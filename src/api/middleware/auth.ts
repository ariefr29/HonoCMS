import { createMiddleware } from 'hono/factory'
import type { AppEnv } from '../../types'

/** Cookie name for session token */
const SESSION_COOKIE = 'hono_session'

/**
 * Auth guard middleware.
 * Parses the session cookie, decodes the user payload,
 * and sets `c.set('user', ...)` for downstream handlers.
 */
export const authGuard = createMiddleware<AppEnv>(async (c, next) => {
  const cookie = c.req.raw.headers.get('cookie') ?? ''
  const sessionToken = parseCookie(cookie, SESSION_COOKIE)

  if (!sessionToken) {
    return c.redirect('/auth/login')
  }

  try {
    const payload = decodeSession(sessionToken)
    c.set('user', payload)
  } catch {
    return c.redirect('/auth/login')
  }

  await next()
})

/**
 * Admin-only guard. Must be used AFTER authGuard.
 * Checks that the authenticated user has the ADMIN role.
 */
export const adminGuard = createMiddleware<AppEnv>(async (c, next) => {
  const user = c.get('user')
  if (!user || user.role !== 'ADMIN') {
    return c.text('Forbidden', 403)
  }
  await next()
})

// ─── Session Encoding/Decoding (simple base64 for starterkit) ──

/**
 * Encode user data into a session token.
 * In production, replace with signed JWT or encrypted cookie.
 */
export const encodeSession = (user: { id: number; email: string; role: 'ADMIN' | 'USER' }): string => {
  return btoa(JSON.stringify(user))
}

/** Decode a session token back into user data */
export const decodeSession = (token: string): { id: number; email: string; role: 'ADMIN' | 'USER' } => {
  return JSON.parse(atob(token))
}

/** Build a Set-Cookie header string */
export const buildSessionCookie = (token: string, maxAge = 86400): string => {
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`
}

/** Build a cookie deletion header */
export const clearSessionCookie = (): string => {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
}

// ─── Helpers ────────────────────────────────────────────────────

/** Parse a specific cookie from a Cookie header string */
const parseCookie = (cookieHeader: string, name: string): string | null => {
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}
