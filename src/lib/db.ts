import { drizzle } from 'drizzle-orm/d1'
import * as schema from '../core/schemas/db'

/** Create a Drizzle ORM instance from a Cloudflare D1 binding */
export const createDb = (d1: D1Database) => {
  return drizzle(d1, { schema })
}

/** Convenience type for the database instance */
export type Database = ReturnType<typeof createDb>
