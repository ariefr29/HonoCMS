import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import type { AppEnv } from '../../types'
import { createDb } from '../../lib/db'
import { insertItemSchema, updateItemSchema } from '../../core/schemas/validation'
import * as ItemService from '../../core/services/item.service'
import { DashboardPage } from '../../web/pages/admin/DashboardPage'
import { ItemsPage } from '../../web/pages/admin/ItemsPage'
import { ItemFormPage } from '../../web/pages/admin/ItemFormPage'

const admin = new Hono<AppEnv>()

// ─── Dashboard ──────────────────────────────────────────────────

admin.get('/', async (c) => {
  const db = createDb(c.env.DB)
  const user = c.get('user')!
  const allItems = await ItemService.getAllItems(db)
  const published = allItems.filter((i) => i.status === 'published').length
  const drafts = allItems.filter((i) => i.status === 'draft').length

  return c.render(
    <DashboardPage
      user={{ email: user.email, role: user.role }}
      stats={{ totalItems: allItems.length, published, drafts }}
    />
  )
})

// ─── Items CRUD ─────────────────────────────────────────────────

/** List all items */
admin.get('/items', async (c) => {
  const db = createDb(c.env.DB)
  const user = c.get('user')!
  const allItems = await ItemService.getAllItems(db)

  return c.render(
    <ItemsPage user={{ email: user.email, role: user.role }} items={allItems} />
  )
})

/** New item form */
admin.get('/items/new', (c) => {
  const user = c.get('user')!
  return c.render(
    <ItemFormPage user={{ email: user.email, role: user.role }} />
  )
})

/** Create item */
admin.post('/items', zValidator('form', insertItemSchema), async (c) => {
  const data = c.req.valid('form')
  const db = createDb(c.env.DB)
  const user = c.get('user')!

  try {
    await ItemService.createItem(db, data, user.id)
    return c.redirect('/admin/items')
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to create item'
    return c.render(
      <ItemFormPage user={{ email: user.email, role: user.role }} error={message} />
    )
  }
})

/** Edit item form */
admin.get('/items/:id/edit', async (c) => {
  const id = c.req.param('id')
  const db = createDb(c.env.DB)
  const user = c.get('user')!

  try {
    const item = await ItemService.getItemById(db, id)
    return c.render(
      <ItemFormPage user={{ email: user.email, role: user.role }} item={item} />
    )
  } catch {
    return c.redirect('/admin/items')
  }
})

/** Update item */
admin.post('/items/:id/edit', zValidator('form', updateItemSchema), async (c) => {
  const id = c.req.param('id')
  const data = c.req.valid('form')
  const db = createDb(c.env.DB)
  const user = c.get('user')!

  try {
    await ItemService.updateItem(db, id, data)
    return c.redirect('/admin/items')
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to update item'
    const item = await ItemService.getItemById(db, id).catch(() => null)
    return c.render(
      <ItemFormPage user={{ email: user.email, role: user.role }} item={item} error={message} />
    )
  }
})

/** Delete item */
admin.post('/items/:id/delete', async (c) => {
  const id = c.req.param('id')
  const db = createDb(c.env.DB)

  try {
    await ItemService.deleteItem(db, id)
  } catch {
    // Silently handle — item may already be deleted
  }
  return c.redirect('/admin/items')
})

export default admin
