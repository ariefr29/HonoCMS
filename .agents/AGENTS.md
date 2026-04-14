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
5. **Vanilla CSS**: Kept as `style.css` acting based on CSS Variables to build component-like styling tokens locally. No Tailwind required.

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
