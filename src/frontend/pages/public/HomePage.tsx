import { PublicLayout } from '../../layouts/PublicLayout';

export const HomePage = () => {
    return (
        <PublicLayout title="Welcome">
            <section class="py-24 sm:py-32 px-4 text-center">
                <div class="max-w-3xl mx-auto">
                    <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-900 mb-6">
                        Starterkit Hono + HTMX 🚀
                    </h1>
                    <p class="text-lg sm:text-xl text-neutral-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                        Membangun monolith cepat tanpa repot setup. Dilengkapi Drizzle ORM, dual-mode database (Turso/SQLite) dan styling TailwindCSS v4 terbaru, siap deploy kapan saja.
                    </p>
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                       <a href="/admin/login" class="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg shadow-sm transition-all focus:ring-4 focus:ring-primary-100">
                           Masuk CMS Area
                       </a>
                       <a href="https://hono.dev" target="_blank" class="w-full sm:w-auto bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 font-medium py-3 px-8 rounded-lg transition-all">
                           Baca Docs
                       </a>
                    </div>
                </div>
            </section>
        </PublicLayout>
    )
}
