# Getting Started

## Prerequisites

- **Node.js** >= 18
- **pnpm** >= 9
- **Wrangler CLI** (installed as dev dependency)

## Installation

```bash
# Clone the project
git clone <repo-url> hono-cms
cd hono-cms

# Install dependencies
pnpm install
```

## Local Development

```bash
# Start the dev server
pnpm dev
```

The app will be available at `http://localhost:5173`.

## Database Setup

### 1. Create D1 Database

```bash
pnpm wrangler d1 create hono-cms-db
```

Copy the `database_id` from the output and update `wrangler.toml`.

### 2. Generate Migrations

```bash
pnpm db:generate
```

### 3. Apply Migrations (Local)

```bash
pnpm db:migrate:local
```

### 4. Apply Migrations (Remote/Production)

```bash
pnpm db:migrate:remote
```

## R2 Bucket Setup (Optional)

```bash
pnpm wrangler r2 bucket create hono-cms-bucket
```

Update the `bucket_name` in `wrangler.toml` if needed.

## Environment Variables

Create a `.dev.vars` file in the project root for local development:

```
SESSION_SECRET=your-secret-key-here
```

## Deployment

### Deploy to Cloudflare Pages

```bash
# Build
pnpm build

# Deploy
pnpm deploy
```

### Or use Wrangler directly

```bash
pnpm wrangler pages deploy dist
```

## Project Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start local dev server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build locally |
| `pnpm deploy` | Deploy to Cloudflare Pages |
| `pnpm db:generate` | Generate Drizzle migrations |
| `pnpm db:migrate:local` | Apply migrations locally |
| `pnpm db:migrate:remote` | Apply migrations to remote D1 |
| `pnpm typecheck` | Run TypeScript type checking |
