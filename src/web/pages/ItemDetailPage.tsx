import type { FC } from 'hono/jsx'
import { PublicLayout } from '../layouts/PublicLayout'
import type { Item } from '../../core/schemas/db'

type ItemDetailPageProps = {
  item: Item
}

/** Public item detail page */
export const ItemDetailPage: FC<ItemDetailPageProps> = ({ item }) => {
  return (
    <PublicLayout title={item.title}>
      <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <header class="mb-8 border-b border-slate-200 pb-8">
          <div class="flex items-center gap-3 mb-4">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700 capitalize">
              {item.type}
            </span>
            <time class="text-sm text-slate-500">{item.createdAt}</time>
          </div>
          <h1 class="text-4xl font-bold text-slate-900 mb-4">{item.title}</h1>
        </header>

        {/* Content */}
        <div class="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed">
          {item.content || <p class="text-slate-400 italic">No content available.</p>}
        </div>

        {/* Footer/Metadata */}
        {item.metadata && Object.keys(item.metadata as object).length > 0 && (
          <div class="mt-12 pt-8 border-t border-slate-100">
            <h4 class="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Metadata</h4>
            <pre class="bg-slate-50 p-4 rounded-lg text-xs overflow-x-auto border border-slate-200">
              {JSON.stringify(item.metadata, null, 2)}
            </pre>
          </div>
        )}

        <div class="mt-12 pt-8">
          <a href="/" class="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-2 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to list
          </a>
        </div>
      </article>
    </PublicLayout>
  )
}
