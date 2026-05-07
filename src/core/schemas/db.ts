import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'

// ─── Users Table ────────────────────────────────────────────────
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['ADMIN', 'USER'] }).notNull().default('USER'),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
})

// ─── Items Table ────────────────────────────────────────────────
export const items = sqliteTable('items', {
  id: text('id').primaryKey(), // ULID generated in service layer
  slug: text('slug').notNull().unique(),
  type: text('type').notNull().default('post'), // Discriminator: 'post', 'product', 'page', etc.
  title: text('title').notNull(),
  content: text('content').notNull().default(''),
  metadata: text('metadata', { mode: 'json' }).$type<Record<string, unknown>>().default({}),
  status: text('status', { enum: ['draft', 'published'] }).notNull().default('draft'),
  userId: integer('user_id').notNull().references(() => users.id),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`),
})

// ─── Type Exports ───────────────────────────────────────────────
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type Item = typeof items.$inferSelect
export type NewItem = typeof items.$inferInsert
