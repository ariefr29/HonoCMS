# HonoCMS Starterkit Boilerplate

Boilerplate / Template dasar yang siap pakai untuk development web app monolith menggunakan stack **Hono** + **HTMX** + **Drizzle ORM**, dengan target deploy ke Vercel.

## Fitur Utama
- **Monolith Structure**: Frontend dan Backend (API/DB) dalam satu codebase yang rapi.
- **Hono JSX**: Templating engine bawaan Hono untuk Server-Side Rendering (SSR).
- **HTMX Built-in**: Siap dipakai untuk interaktivitas UI yang dinamis tanpa nge-build SPA yang berat.
- **Drizzle ORM**: Type-safe query dengan dukungan multi-database.
- **Dev to Prod DB Mode**:
  - `development`: Menggunakan lokal SQLite file (`local.db`) — langsung jalan tanpa setup tambahan.
  - `production`: Terkoneksi ke Turso (LibSQL) untuk serverless database.
- **CMS / Admin Panel**: Auth dan layout dashboard yang terpisah dari halaman user. Auth menggunakan Session-Cookie mechanism (lebih cocok dibanding JWT untuk aplikasi SSR + HTMX).
- **Tailwind CSS v4**: Global utilities tersistematisasi langsung menggunakan fitur terbaru `@tailwindcss/cli`, clean & modern.
- **Utility `cn()`**: Sudah terpasang `clsx` & `tailwind-merge` (`src/lib/utils.ts`) untuk penulisan logic CSS class yang pro & robust.

## Struktur Direktori Utama
```
src/
├── app.ts                  -> Setup Hono middleware & mounts route
├── index.ts                -> Node server launcher (dev) & Vercel entrypoint
├── backend/                -> Business logic, ORM/DB, Auth services
├── frontend/               -> UI: Layouts, Pages, dan reusable components
└── routes/                 -> Definisi route endpoints (Public, Admin, API)
public/                     -> Assets (css, js, images)
```

## Persiapan Environment

1. Rename file env `cp .env.example .env`
2. Atur setingan di `.env` (untuk development cukup pakai db lokal)
   
Meskipun bisa digenerate dari `nanoid()`, ganti `SESSION_SECRET` terlebih dahulu dengan string yang dirandom (min. 32 char).

## Panduan Perintah Development

Instalasi dependencies (wajib pakai pnpm):
```bash
pnpm install
```

Siapkan database lokal & inject data default:
```bash
pnpm db:push   # Terapkan schema schema.ts ke local.db
pnpm db:seed   # Buat user admin@example.com (pass: admin123)
```

Jalankan Development Server:
```bash
pnpm dev
```
Buka: http://localhost:3000

Melihat data di Database lokal menggunakan Drizzle Studio:
```bash
pnpm db:studio
```

## Cara Deploy ke Vercel & Setup Turso

1. **Siapkan Database Turso**:
   - Buat database baru di [Turso Dashboard](https://turso.tech).
   - Ambil Database URL (contoh: `libsql://yourdb-user.turso.io`) dan Auth Token-nya.

2. **Set up Environment Variables di Vercel Dashboard**:
   Tambahkan variabel berikut di menu Env Variables project Vercel kamu:
   - `DATABASE_URL` (Isi URL Turso)
   - `DATABASE_AUTH_TOKEN` (Isi Turso Auth Token)
   - `SESSION_SECRET` (Wajib, generate token acak 32 char)
   - `NODE_ENV` ubah jadi `production`
   
   Karena Vercel tidak bisa nulis seed, jalankan script script migrate dari laptop yang sudah terhubung enviroment Turso untuk seed admin data awal.

3. Deploy menggunakan CLI atau Git hook. (Project ini sudah tersetup routing rewrites di `vercel.json`).

## Panduan Development

### Frontend Components (React-like, but it's Hono JSX)

Components berada di `src/frontend`. Semua menggunakan Hono JSX, syntax mirp React tapi berjalan saat render server side.

```tsx
// src/frontend/components/ui/Badge.tsx
export const Badge = ({ text, type = 'info' }: { text: string, type?: string }) => {
    return <span class={`badge class-badge-${type}`}>{text}</span>
}

// Cara Penggunaan
import { Badge } from '../components/ui/Badge'
return <Badge text="Published" type="success" />
```

### Setup Halaman Baru
Setiap membuat halaman (Page) baru, posisikan file di `src/frontend/pages/`. Contoh `AboutPage.tsx`.

Lalu hubungkan dengan file route di `src/routes/`. Bila page untuk public daftarkan di `src/routes/public.routes.ts`.

### Modifikasi Database Schema
1. Ubah file schema di `src/backend/db/schema/`
2. Jalankan `pnpm db:push` untuk mempush struktur yang baru. (Jika di push error karena ada conflict data lama, jalankan script untuk buat migration).

### Tambah Middleware
Logic tambahan seperti tracking dll letakkan pada file function di `src/backend/middleware/` dan sisipkan (use) pada routes mana yang akan diberikan middlewae tersebut.

## 🤖 Development dengan Agentic AI

Karena boilerplate ini sangat terstruktur, sangat disarankan menggunakan **Agentic AI** (misal: fitur Composer di AI IDE, Claude, dll) untuk mengembangkan fitur dengan cepat. 

**Prompt Wajib Saat Pertama Kali Mulai Sesi:**
Gunakan prompt berikut di awal percakapan dengan AI kamu:

> "Halo, kita akan mengembangkan fitur untuk aplikasi HonoCMS ini. Sebelum melakukan apapun atau menulis kode baru, **wajib baca panduan dan aturan arsitektur di `.agents/AGENTS.md` dan `.agents/rules.md`.** Jika kamu sudah paham struktur project ini, tolong buatkan fitur [NAMA_FITUR_KAMU]."

Dengan prompt ini, AI akan otomatis mengerti cara membuat tabel database, membuat service logic, membuat halaman JSX, dan meregistrasikan rutenya tanpa merusak file yang sudah ada.

contoh prompt start swithc infrastruktur atau runtime:
> Tolong ingat baca panduan .agents. Oh iya sekalian ganti dari vercel ke Bun runtimenya ya

---
_A boilerplate crafted for speed by Devlogor Agent._
