# Architecture Overview

HonoCMS follows a **Modular-Layered Monolith** architecture with strict separation of concerns across 3 layers.

## Layer Diagram

```
┌─────────────────────────────────────────────┐
│  Client (Browser)                           │
└──────────────────┬──────────────────────────┘
                   │ HTTP Request
┌──────────────────▼──────────────────────────┐
│  Layer 1: API (src/api/)                    │
│  ┌──────────┐  ┌──────────────┐             │
│  │ Routes   │  │ Middleware   │             │
│  │          │  │ (Auth, Zod)  │             │
│  └────┬─────┘  └──────────────┘             │
└───────┼─────────────────────────────────────┘
        │ calls Service
┌───────▼─────────────────────────────────────┐
│  Layer 2: Core (src/core/)                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Services │→ │ Repos    │→ │ Schemas  │  │
│  │ (Logic)  │  │ (Drizzle)│  │ (Zod+DB) │  │
│  └──────────┘  └──────────┘  └──────────┘  │
└───────┼─────────────────────────────────────┘
        │ returns data
┌───────▼─────────────────────────────────────┐
│  Layer 3: Web (src/web/)                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Layouts  │  │ Pages    │  │Components│  │
│  │ (JSX)    │  │ (JSX)    │  │ (JSX)    │  │
│  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────┘
```

## Dependency Flow

```
Routes → Services → Repos → Database (D1)
Routes → Pages → Components (JSX Rendering)
```

**Rules:**
- Routes NEVER access the database directly
- Services NEVER import from `api/` or `web/`
- Repos NEVER contain business logic
- Pages/Components NEVER call Services directly

## Directory Structure

```
src/
├── api/              # Layer 1: HTTP Handlers
│   ├── routes/       # Route handlers (auth, items, admin)
│   └── middleware/    # Auth guard, Zod validator
├── core/             # Layer 2: Business Logic & Data
│   ├── schemas/      # Zod + Drizzle schemas (SSoT)
│   ├── repos/        # Data access (Drizzle queries)
│   └── services/     # Business logic
├── web/              # Layer 3: Presentation
│   ├── layouts/      # PublicLayout, PanelLayout
│   ├── pages/        # Full page components
│   ├── components/   # Reusable UI atoms
│   └── scripts/      # Client-side Alpine.js
├── lib/              # Infrastructure (DB helper)
├── index.tsx         # App entry & route mounting
├── renderer.tsx      # JSX Renderer configuration
└── types.ts          # TypeScript type definitions
```

## How to Add a New Feature

1. **Define schema** in `src/core/schemas/` (Zod validation + Drizzle table if needed)
2. **Create repository** in `src/core/repos/` for database queries
3. **Create service** in `src/core/services/` for business logic
4. **Create UI** in `src/web/pages/` (with components in `src/web/components/`)
5. **Wire routes** in `src/api/routes/`
6. **Mount routes** in `src/index.tsx`
