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
- Whenever you add a new aesthetic view, append the corresponding `.css` class to the master `public/css/style.css` if it requires new utilities. Use the standard generic syntax.

## 4. Database Access
- **Never** inject SQL directly. Always map using Drizzle ORM builder syntax (`eq(a, b)`, `.query.table.findFirst()`).
- Separate logic explicitly. Do not combine DB lookup logic rawly into the route unless it's a 1-liner. Extract to `services` whenever logic spans more than 3 lines.

## 5. State/Auth context
- Auth mechanism utilizes Session-encoded storage persisted into SQLite cookies over `session_token`. When protecting a route, apply `requireAuth` on the route level `adminRoute.use('/*', requireAuth)`. Use `c.get('user')` to pull current user.
