/** Cloudflare Bindings for D1, R2, and environment variables */
export type Bindings = {
  DB: D1Database
  BUCKET: R2Bucket
  SESSION_SECRET: string
}

/** Hono app-level variables (set via middleware) */
export type Variables = {
  user: {
    id: number
    email: string
    role: 'ADMIN' | 'USER'
  } | null
}

/** Combined Hono environment type */
export type AppEnv = {
  Bindings: Bindings
  Variables: Variables
}
