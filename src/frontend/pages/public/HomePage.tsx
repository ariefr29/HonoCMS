import { PublicLayout } from '../../layouts/PublicLayout';

export const HomePage = () => {
    return (
        <PublicLayout title="Welcome">
            <section class="hero-section">
                <div class="container text-center">
                    <h1 class="hero-title">Starterkit Hono + HTMX 🚀</h1>
                    <p class="hero-subtitle">Membangun monolith cepat tanpa repot setup. Dilengkapi Drizzle ORM, dual-mode database (Turso/SQLite) dan deploy otomatis ke Vercel.</p>
                    <div class="hero-actions pt-4">
                       <a href="/admin/login" class="btn btn-primary btn-lg">Masuk CMS Area</a>
                       <a href="https://hono.dev" target="_blank" class="btn btn-outline btn-lg">Baca Docs</a>
                    </div>
                </div>
            </section>
        </PublicLayout>
    )
}
