import * as UserRepo from '../repos/user.repo'
import type { Database } from '../../lib/db'
import type { RegisterInput } from '../schemas/validation'

// ─── Password Hashing (Web Crypto API — Edge-compatible) ────────

const ITERATIONS = 100_000
const HASH_ALGORITHM = 'SHA-256'
const KEY_LENGTH = 256

/** Hash a password using PBKDF2 with Web Crypto API */
export const hashPassword = async (password: string): Promise<string> => {
  const encoder = new TextEncoder()
  const salt = crypto.getRandomValues(new Uint8Array(16))

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  )

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: ITERATIONS,
      hash: HASH_ALGORITHM,
    },
    keyMaterial,
    KEY_LENGTH
  )

  const hashArray = new Uint8Array(derivedBits)
  const saltHex = Array.from(salt).map((b) => b.toString(16).padStart(2, '0')).join('')
  const hashHex = Array.from(hashArray).map((b) => b.toString(16).padStart(2, '0')).join('')

  return `${saltHex}:${hashHex}`
}

/** Verify a password against a stored hash */
export const verifyPassword = async (password: string, storedHash: string): Promise<boolean> => {
  const [saltHex, originalHash] = storedHash.split(':')
  if (!saltHex || !originalHash) return false

  const encoder = new TextEncoder()
  const salt = new Uint8Array(saltHex.match(/.{2}/g)!.map((byte) => parseInt(byte, 16)))

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  )

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: ITERATIONS,
      hash: HASH_ALGORITHM,
    },
    keyMaterial,
    KEY_LENGTH
  )

  const hashHex = Array.from(new Uint8Array(derivedBits))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

  return hashHex === originalHash
}

// ─── Auth Business Logic ────────────────────────────────────────

/** Register a new user */
export const register = async (db: Database, input: RegisterInput) => {
  const existing = await UserRepo.findByEmail(db, input.email)
  if (existing) {
    throw new Error('User with this email already exists')
  }

  const passwordHash = await hashPassword(input.password)
  const user = await UserRepo.create(db, {
    email: input.email,
    passwordHash,
    role: input.role ?? 'USER',
  })

  return { id: user.id, email: user.email, role: user.role }
}

/** Login: validate credentials and return user data */
export const login = async (db: Database, email: string, password: string) => {
  const user = await UserRepo.findByEmail(db, email)
  if (!user) {
    throw new Error('Invalid email or password')
  }

  const valid = await verifyPassword(password, user.passwordHash)
  if (!valid) {
    throw new Error('Invalid email or password')
  }

  return { id: user.id, email: user.email, role: user.role }
}
