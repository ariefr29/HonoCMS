import { z } from 'zod'

// ─── Auth Schemas ───────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['ADMIN', 'USER']).default('USER'),
})

// ─── Item Schemas ───────────────────────────────────────────────

export const insertItemSchema = z.object({
  type: z.string().min(1).default('post'),
  title: z.string().min(1, 'Title is required').max(255),
  content: z.string().default(''),
  metadata: z.record(z.unknown()).default({}),
  status: z.enum(['draft', 'published']).default('draft'),
})

export const updateItemSchema = z.object({
  type: z.string().min(1).optional(),
  title: z.string().min(1).max(255).optional(),
  content: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
  status: z.enum(['draft', 'published']).optional(),
})

// ─── Type Exports ───────────────────────────────────────────────

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type InsertItemInput = z.infer<typeof insertItemSchema>
export type UpdateItemInput = z.infer<typeof updateItemSchema>
