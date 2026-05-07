import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import type { AppEnv } from '../../types'
import { createDb } from '../../lib/db'
import { loginSchema, registerSchema } from '../../core/schemas/validation'
import * as AuthService from '../../core/services/auth.service'
import { encodeSession, buildSessionCookie, clearSessionCookie } from '../middleware/auth'
import { LoginPage } from '../../web/pages/LoginPage'
import { RegisterPage } from '../../web/pages/RegisterPage'

const auth = new Hono<AppEnv>()

// ─── Pages ──────────────────────────────────────────────────────

auth.get('/login', (c) => {
  return c.render(<LoginPage />)
})

auth.get('/register', (c) => {
  return c.render(<RegisterPage />)
})

// ─── Actions ────────────────────────────────────────────────────

auth.post('/login', zValidator('form', loginSchema), async (c) => {
  const { email, password } = c.req.valid('form')
  const db = createDb(c.env.DB)

  try {
    const user = await AuthService.login(db, email, password)
    const token = encodeSession({ id: user.id, email: user.email, role: user.role as 'ADMIN' | 'USER' })
    c.header('Set-Cookie', buildSessionCookie(token))
    return c.redirect('/admin')
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Login failed'
    return c.render(<LoginPage error={message} />)
  }
})

auth.post('/register', zValidator('form', registerSchema), async (c) => {
  const data = c.req.valid('form')
  const db = createDb(c.env.DB)

  try {
    await AuthService.register(db, data)
    return c.redirect('/auth/login')
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Registration failed'
    return c.render(<RegisterPage error={message} />)
  }
})

auth.get('/logout', (c) => {
  c.header('Set-Cookie', clearSessionCookie())
  return c.redirect('/')
})

export default auth
