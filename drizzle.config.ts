import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  out: './drizzle',
  schema: './src/core/schemas/db.ts',
  dialect: 'sqlite',
})
