# 🚀 HonoCMS Fullstack Starterkit

A premium, edge-ready **Fullstack Modular Starterkit** built with Hono, Drizzle ORM, and Cloudflare Pages. Designed for performance, type-safety, and clean architecture.

## ✨ Features

- **Edge-First Performance**: Optimized for Cloudflare Pages (Advanced Mode).
- **Clean Architecture**: Strict 3-layer separation (API, Core, Web).
- **Type-Safe Everything**: Full TypeScript integration with Zod & Drizzle.
- **Flexible Data Model**: Agnostic "Items" system with JSON metadata for any use case.
- **Modern UI**: Hono JSX for SSR and Alpine.js for lightweight client interactivity.
- **Secure Auth**: Session-based authentication with edge-compatible PBKDF2 hashing.

## 🏗️ Architecture

This project follows the **Modular-Layered Monolith** pattern:

- `src/api`: HTTP Handlers, Routing, and Middleware.
- `src/core`: Business Logic (Services), Data Access (Repos), and Schemas.
- `src/web`: UI Presentation (Layouts, Pages, Components).
- `src/lib`: Infrastructure & Database initialization.

Detailed architecture docs can be found in [docs/architecture.md](./docs/architecture.md).

## 🛠️ Developer Workflow (How to build)

Untuk pemula, ikuti alur ini saat ingin menambah fitur baru (misalnya fitur "Blog"):

1.  **Schema**: Tentukan struktur data di `src/core/schemas/db.ts` dan validasi di `validation.ts`.
2.  **Logic**: Buat fungsi query di `src/core/repos/` dan logika bisnis di `src/core/services/`.
3.  **UI**: Buat tampilan halaman di `src/web/pages/` menggunakan Layout yang sudah ada.
4.  **Route**: Daftarkan alamat URL baru di `src/api/routes/` dan hubungkan ke service serta halaman UI.

## 🤖 For AI Agents

If you are an AI coding assistant, please **read [AGENTS.md](./AGENTS.md) first**. It contains the strict architectural rules and coding standards required to maintain this project's integrity.


## 🛠️ Technical Stack

- **Framework**: [Hono.js](https://hono.dev)
- **Database**: [Cloudflare D1](https://developers.cloudflare.com/d1/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team)
- **Validation**: [Zod](https://zod.dev)
- **Styling**: Tailwind CSS (CDN)
- **Interactivity**: [Alpine.js](https://alpinejs.dev)

## 🚀 Quick Start

### 1. Installation

```bash
pnpm install
cp .dev.vars.example .dev.vars
```

### 2. Database Setup

```bash
# Generate migrations
pnpm db:generate

# Create local D1 database & apply migrations
pnpm db:migrate:local
```

### 3. Development

```bash
pnpm dev
```

Visit `http://localhost:5173` to see your app.

## 📚 Documentation

- [Getting Started Guide](./docs/getting-started.md)
- [Architecture Deep Dive](./docs/architecture.md)
- [API Reference](./docs/api-reference.md)
- [Changelog](./docs/CHANGELOG.md)

## 📄 License

MIT
