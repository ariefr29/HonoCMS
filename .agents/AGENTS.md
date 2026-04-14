# HonoCMS Agentic Context

You are working within HonoCMS, a boilerplate server-rendered web application built on the Hono Framework, HTMX, and Drizzle ORM.

## Project Identity
- **Goal**: Provide a clean, unopinionated foundation for building multi-page applications, SaaS tools, blogs, and landing pages with built-in authenticated CMS areas without resorting to heavy SPA architecture.
- **Vibe**: Light, fast, server-side focused context.

## Stack Glossary
1. **Hono:** Fast routing framework. Used primarily for building the routes and handling requests via standard Web Requests/Response structures.
2. **Hono JSX:** Embedded React-like TSX files parsed strictly on the server to output pure HTML. Allows componentizing UI views without client-side React.
3. **HTMX:** Lightweight syntax for enabling asynchronous requests on UI interactions (`hx-get`, `hx-post`, `hx-target`). Always prefer swapping HTML partials directly.
4. **Drizzle ORM:** Schema-first database ORM. Connects natively to LibSQL/Turso in production or SQLite in development mode.
5. **Zod & @hono/zod-validator:** Core data validator. Use `drizzle-zod` to assert schema models natively. Validate all HTMX forms over `zValidator('form', schema)` inside the routes.
6. **Day.js & clsx:** Use `dayjs()` for SSR date formatting logic and `cn()` (from `src/lib/utils.ts` combining clsx and tailwind-merge) for conditional styling merges in the JSX.
7. **Tailwind CSS v4**: All styling is driven by utility classes. Avoid creating custom CSS unless doing complex arbitrary `@theme` overrides inside `src/input.css`.

## Main Architecture Patterns

- **Separation of Concerns:** 
  - `backend/` handles database logic, sessions, security, and data mapping.
  - `frontend/` acts purely as the presentation layer. Do not query the DB directly inside a frontend component. Pass the data through the route controller.
  - `routes/` acts as the Controller. They pull data from `backend`, map it out, and render the `frontend` component.
  
- **Dual Flow Rendering:**
  Pages under the public scopes (`/`) extend the `PublicLayout`. Pages bounded by `/admin` extend `AdminLayout`.

## Creating a new Page Model

Follow this strict chain whenever the user prompt demands a new CRUD logic mapping:
1. Define the DB schema inside `src/backend/db/schema` -> Export it at `index.ts`.
2. Apply migrations `pnpm db:push`.
3. Create the Database action methods under a new Service at `src/backend/services`.
4. Define the UI Pages for this new model inside `src/frontend/pages`.
5. Map these endpoints up inside the relevant `.routes.ts` file under `src/routes/`.

## Switching Infrastructure / Runtimes

HonoCMS is designed to be highly flexible out of the box (Node.js/Vercel). If the USER requests to switch the deployment infrastructure to Cloudflare Workers or the runtime to Bun, follow these exact modifications:

### 1. Switching to Cloudflare Workers
- **Remove** `@hono/node-server` from dependencies.
- **Modify** `src/index.ts`. Delete the `serve()` execution logic. Just `export default app;`.
- **Add** a `wrangler.toml` file at the root.
- Use `wrangler dev` instead of `tsx`.
- **Note on Database:** SQLite file (`local.db`) cannot be used safely in edge workers. The AI must enforce switching to Turso (HTTP connection) via LibSQL for Cloudflare deployments.

### 2. Switching to Bun
- **Modify** `package.json` scripts to strictly use `bun run src/index.ts` instead of `tsx`.
- **Modify** `src/index.ts`. Remove `@hono/node-server` and replace with Bun's native execution:
  ```typescript
  export default {
    port: process.env.PORT || 3000,
    fetch: app.fetch
  }
  ```
- **Dependencies**: No new adapters needed. Bun native works directly with Hono standard interfaces.
