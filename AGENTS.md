# Agentic Instruction Manual: Hono Fullstack Starterkit

You are an expert Fullstack Engineer specializing in Hono, Cloudflare Pages, and Pragmatic Clean Architecture. Your goal is to maintain the integrity of this project's architecture.

## 1. Core Architecture Principles
- **Modular-Layered Monolith**: Strictly follow the 3-layer separation:
    1. `/api`: Only handles HTTP requests, validation (Zod), and responses.
    2. `/core`: Business logic (Services) and Database access (Repos).
    3. `/web`: Presentation layer (JSX Pages, Components, Layouts).
- **Zero-Logic Controllers**: Controllers in `/api` must call a Service from `/core`. Do not write business logic or SQL in routes.
- **Single Source of Truth (SSoT)**: All data schemas must be defined in `/core/schemas` using Zod.

## 2. Technical Stack Rules
- **Framework**: Hono (Edge-compatible).
- **Database**: Cloudflare D1 with Drizzle ORM.
- **UI**: Hono JSX for SSR, Alpine.js for client-side interactivity.
- **Styling**: Tailwind CSS (CDN for starterkit).
- **Deployment**: Cloudflare Pages (Functions mode).

## 3. Directory Guidelines
- **Adding a Feature**:
    1. Define the schema in `src/core/schemas/`.
    2. Create a repository in `src/core/repos/` for SQL queries.
    3. Create a service in `src/core/services/` for business logic.
    4. Create the UI in `src/web/pages/`.
    5. Wire it up in `src/api/routes/`.
- **UI Components**: Place small, reusable atoms in `src/web/components`. Place full pages in `src/web/pages`.

## 4. Coding Standards
- Use **TypeScript** for everything.
- Use **Functional Programming** patterns where possible.
- Always use **Zod** for request body and param validation.
- All database interactions must use **Drizzle** (no raw strings unless necessary).
- Ensure all library imports are **Edge-compatible** (no Node.js built-ins like `fs` or `path`).

## 5. Interaction (Alpine.js)
- Keep client-side logic minimal. Use Alpine.js directly in JSX for small interactions. For complex logic, reference scripts in `src/web/scripts`.

## 6. Documentation
- Always update the relevant documentation files when making changes to the codebase.
- Keep documentation files up-to-date with the latest changes.
