import type { FC } from 'hono/jsx'
import { PublicLayout } from '../layouts/PublicLayout'
import { ItemCard } from '../components/ItemCard'
import type { Item } from '../../core/schemas/db'

type HomePageProps = {
  items: Item[]
}

/** Public landing page listing published items */
export const HomePage: FC<HomePageProps> = ({ items }) => {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section class="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div class="text-center">
            <h1 class="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Welcome to <span class="text-primary-200">HonoCMS</span>
            </h1>
            <p class="text-lg text-primary-100 max-w-2xl mx-auto mb-8">
              A fullstack modular starterkit built with Hono, Drizzle ORM, and Cloudflare Pages.
              Fast, type-safe, and edge-first.
            </p>
            <div class="flex items-center justify-center gap-4">
              <a href="/auth/login" class="inline-flex items-center px-6 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors shadow-lg">
                Get Started
              </a>
              <a href="https://github.com" target="_blank" rel="noopener" class="inline-flex items-center px-6 py-3 border-2 border-primary-300 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors">
                View Source
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Items Grid */}
      <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-2xl font-bold text-slate-900">Latest Items</h2>
          <span class="text-sm text-slate-500">{items.length} item{items.length !== 1 ? 's' : ''}</span>
        </div>

        {items.length > 0 ? (
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div class="text-center py-16 bg-white rounded-xl border border-slate-200">
            <div class="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-700 mb-2">No items yet</h3>
            <p class="text-sm text-slate-500 mb-6">Start by creating your first item from the admin panel.</p>
            <a href="/auth/login" class="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
              Go to Admin
            </a>
          </div>
        )}
      </section>
    </PublicLayout>
  )
}
