import * as ItemRepo from '../repos/item.repo'
import type { Database } from '../../lib/db'
import type { InsertItemInput, UpdateItemInput } from '../schemas/validation'

// ─── Helpers ────────────────────────────────────────────────────

/** Generate a ULID-like unique ID (edge-compatible) */
const generateId = (): string => {
  const timestamp = Date.now().toString(36)
  const randomPart = Array.from(crypto.getRandomValues(new Uint8Array(10)))
    .map((b) => b.toString(36).padStart(2, '0'))
    .join('')
  return `${timestamp}${randomPart}`.slice(0, 26)
}

/** Generate a URL-friendly slug from a title and ensure uniqueness */
const generateUniqueSlug = async (db: Database, title: string): Promise<string> => {
  const baseSlug = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

  let slug = baseSlug
  let counter = 1

  // Check database for existing slug and increment until unique
  while (true) {
    const existing = await ItemRepo.findBySlug(db, slug)
    if (!existing) break
    slug = `${baseSlug}-${counter}`
    counter++
  }

  return slug
}

// ─── Item Business Logic ────────────────────────────────────────

/** Create a new item with auto-generated ID and smart unique slug */
export const createItem = async (db: Database, data: InsertItemInput, userId: number) => {
  const slug = await generateUniqueSlug(db, data.title)
  return ItemRepo.create(db, {
    id: generateId(),
    slug,
    type: data.type,
    title: data.title,
    content: data.content,
    metadata: data.metadata,
    status: data.status,
    userId,
  })
}

/** Get all items (admin view — includes drafts) */
export const getAllItems = async (db: Database) => {
  return ItemRepo.findAll(db)
}

/** Get all published items (public view) */
export const getPublishedItems = async (db: Database) => {
  return ItemRepo.findAllPublished(db)
}

/** Get a single item by slug */
export const getItemBySlug = async (db: Database, slug: string) => {
  const item = await ItemRepo.findBySlug(db, slug)
  if (!item) throw new Error('Item not found')
  return item
}

/** Get a single item by ID */
export const getItemById = async (db: Database, id: string) => {
  const item = await ItemRepo.findById(db, id)
  if (!item) throw new Error('Item not found')
  return item
}

/** Update an item */
export const updateItem = async (db: Database, id: string, data: UpdateItemInput) => {
  const item = await ItemRepo.update(db, id, data)
  if (!item) throw new Error('Item not found')
  return item
}

/** Delete an item */
export const deleteItem = async (db: Database, id: string) => {
  return ItemRepo.remove(db, id)
}
