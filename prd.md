# PRD: Hono Fullstack Modular Starterkit (Cloudflare Pages)

## 1. Project Overview
Membangun sebuah **Fullstack Starterkit** menggunakan framework **Hono** yang dideploy ke **Cloudflare Pages**. Starterkit ini harus bersifat **Agnostic Resource Manager**, artinya ia harus bisa mengelola entitas data umum (Items) yang bisa dikembangkan menjadi Blog, Toko Digital, atau Dashboard CMS di masa depan.

*   **Goal:** Performa maksimal (Edge-first), Type-safety (TypeScript), dan struktur kode yang sangat disiplin (Clean Architecture).
*   **Target Platform:** Cloudflare Pages (Advanced Mode).

---

## 2. Technical Stack (The "How")
AI Agent wajib mematuhi stack berikut tanpa pengecualian:
- **Server Framework:** Hono.js (Edge Runtime).
- **Database:** Cloudflare D1.
- **ORM:** Drizzle ORM.
- **Validation:** Zod (Shared between API & UI).
- **Frontend UI:** Hono JSX (Server-Side Rendering).
- **Frontend Interactivity:** Alpine.js (Lightweight Client-side).
- **Styling:** Tailwind CSS (untuk starterkit ini agar dev lebih cepat dan mudah).
- **Project Tooling:** Wrangler CLI & Vite.

---

## 3. Architecture Blueprint
Agent harus mengimplementasikan struktur folder **Modular-Layered Monolith**:

```text
src/
├── api/          # Layer 1: HTTP Handlers & Routing
│   ├── routes/   # Grouping: auth.ts, items.ts, admin.ts
│   └── middleware/ # Auth guard, Zod validator
├── core/         # Layer 2: Business Logic & Data
│   ├── services/ # Business rules (e.g., auth logic, slug generation)
│   ├── repos/    # Database Access (Drizzle queries)
│   └── schemas/  # Zod schemas (Source of Truth for data)
├── web/          # Layer 3: UI Presentation
│   ├── components/ # Reusable UI atoms
│   ├── layouts/    # Master templates (Base, Auth, Panel)
│   ├── pages/      # Full-page JSX components
│   └── scripts/    # Client-side Alpine.js logic
├── lib/          # Infrastructure config (D1, R2 initialization)
├── index.ts      # App entry & Route mounting
├── renderer.tsx  # Hono JSX Renderer configuration
└── types.ts      # Cloudflare Bindings & Global Types
```

Final Project Blueprint (Root Context):
```
/
├── .wrangler/          # Local dev persistence (D1, KV, R2)
├── public/             # Static assets (Favicon, CSS, Global JS)
├── src/                # [The 3-Layer Architecture] - Sesuai PRD
├── AGENTS.md           # Rules of Engagement
├── wrangler.toml       # Cloudflare Bindings (D1, R2, KV config)
├── drizzle.config.ts   # Database Migration settings
├── package.json        # Dependencies (Hono, Drizzle, Zod, Tailwind)
├── tsconfig.json       # TypeScript configuration (Edge-compatible)
└── vite.config.ts      # Build tool for Cloudflare Pages
```

---

## 4. Core Features Requirements

### A. Flexible Resource Management (Items)
Alih-alih tabel yang kaku, buat tabel `items` yang fleksibel:
- **Fields:** `id` (ULID/UUID), `slug`, `type` (discriminator), `title`, `content`, `metadata` (JSON), `status`, `user_id`.
- **Logic:** `metadata` harus bisa menyimpan properti tambahan (misal: harga untuk produk, atau nama kategori untuk blog).

### B. Authentication System
- Implementasi session-based atau JWT menggunakan middleware Hono.
- Roles: `ADMIN` dan `USER`.
- Protect routes: Area `/admin/*` hanya bisa diakses oleh role ADMIN.

### C. Master Layouting
- Setup `jsxRenderer` di `renderer.tsx`.
- Harus ada minimal 2 layout: `PublicLayout` (Clean) dan `PanelLayout` (Sidebar-based).

### D. Cloudflare Integration
- Gunakan `c.env` untuk akses D1 dan R2.
- Setup `wrangler.toml` yang menyertakan d1_databases dan r2_buckets.

---

## 5. Database Schema (Drizzle)
Instruksikan Agent untuk membuat schema berikut:
- **User Table:** `id`, `email`, `password_hash`, `role`.
- **Item Table:** `id`, `slug`, `type`, `title`, `content`, `metadata` (JSONB), `status`, `created_at`, `user_id`.

---

## 6. Implementation Steps for Agent
1.  **Setup Environment:** Inisialisasi Hono project dengan Vite dan Cloudflare Pages preset.
2.  **Infrastructure:** Setup Drizzle dengan driver D1.
3.  **Core Layer:** Buat Zod schemas dan Repository dasar untuk CRUD `items`.
4.  **Middleware:** Buat Zod validator middleware dan Auth middleware.
5.  **UI Setup:** Implementasikan `renderer.tsx` dan Layout dasar menggunakan Tailwind CSS.
6.  **Feature Wiring:** Buat satu alur lengkap (Create Item dari Admin Panel -> Tampil di Landing Page).

---

## 7. Quality Gate (Definition of Done)
- [ ] Kode lulus TypeScript strict check.
- [ ] Tidak ada query SQL di dalam `src/api/routes`.
- [ ] Validasi Zod diterapkan di setiap request `POST/PUT`.
- [ ] Layouting berjalan otomatis via `c.render()`.
- [ ] Aplikasi dapat dijalankan secara lokal via `wrangler pages dev`.
