# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1]

### Added
- **CSS Framework**: Migrated to **Tailwind CSS v4** using the new `@tailwindcss/cli`.
- **UI Redesign**: 
  - Admin Dashboard overhauled with a professional "WordPress-style" look (Dark sidebar, clean white cards).
  - Public interface updated with a modern hero section and sleek navigation.
- **Utility Layer**: Added `src/lib/utils.ts` featuring the `cn()` helper (combining `clsx` and `tailwind-merge`) for robust class management.
- **Form Validation**: Integrated `zod`, `@hono/zod-validator`, and added automatic schema generation via `drizzle-zod`.
- **Formatting**: Integrated `dayjs` for flexible server-side date manipulation.
- **Agent Intelligence**: 
  - Added strict protocols in `.agents/rules.md` to enforce **Context7 MCP** usage for library research.
  - Implemented a "Zero Hallucination Policy" for package management.

### Changed
- **Route Enhancements**: Replaced standard Hono `c.req.parseBody()` with the `zValidator('form', schema)` middleware on Admin Auth routes for cleaner abstraction and type-safety.
- **Rule Adjustments**: Extended `AGENTS.md` and `rules.md` to feed contexts involving Zod and strict infrastructure switching guides.
- **Dev Workflow**: Updated `pnpm dev` to run concurrently, watching both the Hono server and Tailwind CLI compiler.
- **Project Version**: Stabilized at `0.1.1`.

## [0.1.0] - Initial Release

### Added
- **Core Stack**: Initiated Hono, Drizzle ORM, and HTMX as the core building blocks.
- **Architecture**: Established a strict monolithic architecture cleanly dividing the project into `backend` (logic, services, database), `frontend` (UI, pages, components inside Hono JSX), and `routes`.
- **Database Model**: Setup Drizzle ORM schema configs catering to a dual-usage scenario — zero-setup local SQLite for development, and LibSQL / Turso provider for edge connection on production.
- **Auth Service**: Bootstrapped basic Session-based cookie Authentication complete with bcrypt hashing ready to be used over the CMS endpoints. (Uses local sessions schema rather than JWT context since it is specifically server rendered, protecting XSS).
- **Frontend Assets**: Created the layouts (Public Layout & Admin Layout), along with pre-designed Vanilla CSS mapping system colors and metrics over custom CSS variables (`public/css/style.css`).
- **Basic Pages**: Populated with Home, Admin Login, and Admin Dashboard pages. Wait out-of-the-box UI routing is ready out the gate.
- **Tooling Integrations**: Installed `tsx` dev runner, prepared a `drizzle.config.ts`, added the Database Seed logic (`pnpm db:seed`), and generated complete initial config mappings (`tsconfig.json`, Vercel Deployment Settings, and default environment flags).
