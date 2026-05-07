# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [0.1.0] - 2025-05-08

### Added

- **Project scaffolding** with Vite, Wrangler, TypeScript, and pnpm
- **3-Layer Architecture**: API → Core → Web (Modular-Layered Monolith)
- **Database layer** with Drizzle ORM for Cloudflare D1
  - `users` table (id, email, password_hash, role, created_at)
  - `items` table (id, slug, type, title, content, metadata, status, user_id, timestamps)
- **Zod validation schemas** as Single Source of Truth (SSoT)
  - Login, Register, InsertItem, UpdateItem schemas
- **Authentication system**
  - Session-based auth with cookie management
  - PBKDF2 password hashing via Web Crypto API (edge-compatible)
  - Auth guard and Admin role guard middleware
- **Item management service**
  - Full CRUD operations with auto-generated ULID IDs and URL slugs
  - Flexible `metadata` JSON field for extensibility
- **SSR UI with Hono JSX**
  - `PublicLayout` — clean public-facing layout
  - `PanelLayout` — sidebar-based admin panel with Alpine.js toggle
  - Homepage with hero section and items grid
  - Login and Register pages with form validation
  - Admin dashboard with stats cards
  - Admin items list with table view
  - Admin item create/edit form
- **Styling** via Tailwind CSS CDN with custom color palette
- **Client-side interactivity** via Alpine.js CDN
- **API endpoints**
  - `GET/POST /auth/*` — login, register, logout
  - `GET /api/items` — public items listing (JSON)
  - `GET /api/items/:slug` — public item detail (JSON)
  - `GET/POST /admin/*` — protected admin CRUD
- **Documentation**
  - Architecture overview with layer diagram
  - Getting started guide
  - API reference
  - AGENTS.md for agentic coding instructions
- **Configuration files**
  - `wrangler.toml` with D1 and R2 bindings
  - `drizzle.config.ts` for migration generation
  - `vite.config.ts` with Hono dev server + Cloudflare adapter
  - `.gitignore` for Node/Cloudflare/Drizzle projects
