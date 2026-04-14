# Project Rules

When assisting with code modifications on this codebase, always adhere to the following rules:

## 1. Imports
- Use alias imports when crossing large directory namespaces: `import { x } from '@/frontend/components/x'` where `@/` maps to `src/`.
- Ensure you import the right Hono JSX: `import type { FC, PropsWithChildren } from 'hono/jsx';`
- Always group external imports before internal ones.

## 2. Server Rendered Mentality
- Do not add `useState`, `useEffect` or any React client-hooks. This is purely a server-side rendered JSX platform.
- For interactivity on the frontend, fall back exclusively to utilizing **HTMX** tags (`hx-post`, `hx-swap`) or bare minimal raw JS script tags / hyperscript.

## 3. Style Management
- All pages and UI components must be styled using **Tailwind CSS v4** utility classes right in the JSX tag (`class="text-sm bg-red-500"`). Avoid creating custom CSS unless absolutely necessary via `@theme` overrides in `src/input.css`.
- Use the `cn()` utility (`import { cn } from '../lib/utils'`) to conditionally merge tailwind classes and resolve conflicts.

## 4. Database Access
- **Never** inject SQL directly. Always map using Drizzle ORM builder syntax (`eq(a, b)`, `.query.table.findFirst()`).
- Separate logic explicitly. Do not combine DB lookup logic rawly into the route unless it's a 1-liner. Extract to `services` whenever logic spans more than 3 lines.

## 5. State/Auth context
- Auth mechanism utilizes Session-encoded storage persisted into SQLite cookies over `session_token`. When protecting a route, apply `requireAuth` on the route level `adminRoute.use('/*', requireAuth)`. Use `c.get('user')` to pull current user.

## 6. Dependency & Framework Management (CRITICAL)
- **Zero Hallucination Policy:** Do **NOT** install packages or use new framework APIs based purely on your base knowledge. Base knowledge can be outdated (e.g., using Tailwind v3 syntax instead of v4, or outdated Hono middleware configs).
- **Mandatory MCP Usage:** **ALWAYS** query the **Context7 MCP Server** (`resolve-library-id` -> `query-docs`) before installing *any* new library or performing complex implementations on existing stack frameworks (Hono, HTMX, Tailwind, Drizzle). Ensure versions match the latest specification prior to modifying `package.json`.
