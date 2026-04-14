# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] 

### Added
- **Form Validation**: Integrated `zod`, `@hono/zod-validator`. Added Zod Schema derivation via `drizzle-zod`.
- **Utilities**: Added `dayjs` for flexible time formatting over the standard Date API, and `clsx` for conditional CSS class joining in JSX templates.
- **Route Enhancements**: Replaced standard Hono `c.req.parseBody()` on the auth login POST route with the `zValidator('form', schema)` middleware for clean abstraction.
- **Rule Adjustments**: Extended `AGENTS.md` to feed contexts involving Zod.

## [0.1.0] - Initial Release

### Added
- **Core Stack**: Initiated Hono, Drizzle ORM, and HTMX as the core building blocks.
- **Architecture**: Established a strict monolithic architecture cleanly dividing the project into `backend` (logic, services, database), `frontend` (UI, pages, components inside Hono JSX), and `routes`.
- **Database Model**: Setup Drizzle ORM schema configs catering to a dual-usage scenario — zero-setup local SQLite for development, and LibSQL / Turso provider for edge connection on production.
- **Auth Service**: Bootstrapped basic Session-based cookie Authentication complete with bcrypt hashing ready to be used over the CMS endpoints. (Uses local sessions schema rather than JWT context since it is specifically server rendered, protecting XSS).
- **Frontend Assets**: Created the layouts (Public Layout & Admin Layout), along with pre-designed Vanilla CSS mapping system colors and metrics over custom CSS variables (`public/css/style.css`).
- **Basic Pages**: Populated with Home, Admin Login, and Admin Dashboard pages. Wait out-of-the-box UI routing is ready out the gate.
- **Tooling Integrations**: Installed `tsx` dev runner, prepared a `drizzle.config.ts`, added the Database Seed logic (`pnpm db:seed`), and generated complete initial config mappings (`tsconfig.json`, Vercel Deployment Settings, and default environment flags).
