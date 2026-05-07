import { Hono } from 'hono'
import type { AppEnv } from '../../types'
import { createDb } from '../../lib/db'
import * as ItemService from '../../core/services/item.service'

const items = new Hono<AppEnv>()

// ─── Public API ─────────────────────────────────────────────────

/** GET /api/items — List all published items (JSON) */
items.get('/', async (c) => {
  const db = createDb(c.env.DB)
  const allItems = await ItemService.getPublishedItems(db)
  return c.json({ data: allItems })
})

/** GET /api/items/:slug — Get a single item by slug (JSON) */
items.get('/:slug', async (c) => {
  const slug = c.req.param('slug')
  const db = createDb(c.env.DB)

  try {
    const item = await ItemService.getItemBySlug(db, slug)
    return c.json({ data: item })
  } catch {
    return c.json({ error: 'Item not found' }, 404)
  }
})

export default items
