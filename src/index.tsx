import { Hono } from 'hono'
import { logger } from 'hono/logger'
import type { AppEnv } from './types'
import { renderer } from './renderer'
import { authGuard, adminGuard } from './api/middleware/auth'
import authRoutes from './api/routes/auth'
import itemsRoutes from './api/routes/items'
import adminRoutes from './api/routes/admin'
import { createDb } from './lib/db'
import * as ItemService from './core/services/item.service'
import { HomePage } from './web/pages/HomePage'
import { ItemDetailPage } from './web/pages/ItemDetailPage'

const app = new Hono<AppEnv>()

// ─── Global Middleware ──────────────────────────────────────────
app.use('*', logger())
app.use('*', renderer)

// ─── Public Pages ───────────────────────────────────────────────
app.get('/', async (c) => {
  const db = createDb(c.env.DB)
  const items = await ItemService.getPublishedItems(db)
  return c.render(<HomePage items={items} />)
})

app.get('/items/:slug', async (c) => {
  const db = createDb(c.env.DB)
  const slug = c.req.param('slug')
  try {
    const item = await ItemService.getItemBySlug(db, slug)
    return c.render(<ItemDetailPage item={item} />)
  } catch (e) {
    return c.notFound()
  }
})

// ─── Auth Routes (/auth/*) ─────────────────────────────────────
app.route('/auth', authRoutes)

// ─── Public API Routes (/api/*) ────────────────────────────────
app.route('/api/items', itemsRoutes)

// ─── Admin Routes (/admin/*) — Protected ───────────────────────
app.use('/admin/*', authGuard)
app.use('/admin/*', adminGuard)
app.route('/admin', adminRoutes)

export default app
