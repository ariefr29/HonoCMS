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

## Deployment to Cloudflare Pages

Ikuti langkah-langkah ini untuk memindahkan projek Anda dari lokal ke internet:

### 1. Persiapan Database Remote
Sebelum deploy kode, Anda harus memastikan database D1 di Cloudflare sudah siap.

```bash
# Buat database di Cloudflare (remote)
pnpm wrangler d1 create hono-cms-db
```
*   Ambil `database_id` yang muncul di terminal.
*   Buka `wrangler.toml`, tempel ID tersebut di bagian `database_id`.

### 2. Jalankan Migrasi ke Remote
Agar tabel-tabel (users, items) muncul di database Cloudflare, jalankan:

```bash
pnpm db:migrate:remote
```

### 3. Konfigurasi Environment Variables (Secrets)
**Penting!** File `.dev.vars` tidak akan diunggah ke Cloudflare. Anda harus mengaturnya secara manual:

1.  Masuk ke Dashboard Cloudflare.
2.  Buka **Workers & Pages** > Pilih projek Anda (setelah deploy pertama kali) atau buat projek baru.
3.  Buka tab **Settings** > **Functions** > **Environment Variables**.
4.  Tambahkan variabel: 
    *   `SESSION_SECRET`: (Gunakan string acak yang panjang dan aman).

### 4. Melakukan Deploy
Sekarang Anda siap mengunggah kode Anda.

```bash
# Build dan Deploy sekaligus
pnpm deploy
```

Setelah perintah ini selesai, Anda akan mendapatkan URL (misal: `https://hono-cms.pages.dev`).

---

## 🛠️ Project Scripts Reference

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
