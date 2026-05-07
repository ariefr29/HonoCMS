import { eq } from 'drizzle-orm'
import { users, type NewUser } from '../schemas/db'
import type { Database } from '../../lib/db'

/** Find a user by email address */
export const findByEmail = async (db: Database, email: string) => {
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1)
  return result[0] ?? null
}

/** Find a user by ID */
export const findById = async (db: Database, id: number) => {
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1)
  return result[0] ?? null
}

/** Create a new user */
export const create = async (db: Database, data: NewUser) => {
  const result = await db.insert(users).values(data).returning()
  return result[0]
}
