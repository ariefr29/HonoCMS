import type { FC } from 'hono/jsx'
import type { Item } from '../../core/schemas/db'

type ItemCardProps = {
  item: Item
}

/** Card component for displaying an item preview */
export const ItemCard: FC<ItemCardProps> = ({ item }) => {
  return (
    <article class="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg hover:border-primary-200 transition-all duration-200">
      {/* Type Badge */}
      <div class="flex items-center justify-between mb-3">
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700 capitalize">
          {item.type}
        </span>
        <span class={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${item.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
          {item.status}
        </span>
      </div>

      {/* Title */}
      <h3 class="text-lg font-semibold text-slate-900 group-hover:text-primary-600 transition-colors mb-2">
        <a href={`/items/${item.slug}`}>
          {item.title}
        </a>
      </h3>

      {/* Content Preview */}
      <p class="text-sm text-slate-500 line-clamp-2 mb-4">
        {typeof item.content === 'string' ? item.content.slice(0, 150) : ''}
        {item.content && item.content.length > 150 ? '...' : ''}
      </p>

      {/* Footer */}
      <div class="flex items-center justify-between text-xs text-slate-400">
        <time>{item.createdAt}</time>
        <a href={`/items/${item.slug}`} class="text-primary-600 hover:text-primary-700 font-medium">
          Read more &rarr;
        </a>
      </div>
    </article>
  )
}
