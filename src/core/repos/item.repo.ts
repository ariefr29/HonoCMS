import { eq, desc } from 'drizzle-orm'
import { items, type NewItem } from '../schemas/db'
import type { Database } from '../../lib/db'
import type { UpdateItemInput } from '../schemas/validation'

/** Get all items, ordered by creation date descending */
export const findAll = async (db: Database) => {
  return db.select().from(items).orderBy(desc(items.createdAt))
}

/** Get all published items */
export const findAllPublished = async (db: Database) => {
  return db.select().from(items).where(eq(items.status, 'published')).orderBy(desc(items.createdAt))
}

/** Find an item by its slug */
export const findBySlug = async (db: Database, slug: string) => {
  const result = await db.select().from(items).where(eq(items.slug, slug)).limit(1)
  return result[0] ?? null
}

/** Find an item by its ID */
export const findById = async (db: Database, id: string) => {
  const result = await db.select().from(items).where(eq(items.id, id)).limit(1)
  return result[0] ?? null
}

/** Create a new item */
export const create = async (db: Database, data: NewItem) => {
  const result = await db.insert(items).values(data).returning()
  return result[0]
}

/** Update an existing item */
export const update = async (db: Database, id: string, data: UpdateItemInput) => {
  const result = await db
    .update(items)
    .set({ ...data, updatedAt: new Date().toISOString() })
    .where(eq(items.id, id))
    .returning()
  return result[0] ?? null
}

/** Delete an item by ID */
export const remove = async (db: Database, id: string) => {
  return db.delete(items).where(eq(items.id, id)).returning()
}
