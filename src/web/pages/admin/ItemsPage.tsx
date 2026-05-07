import type { FC } from 'hono/jsx'
import { PanelLayout } from '../../layouts/PanelLayout'
import type { Item } from '../../../core/schemas/db'

type ItemsPageProps = {
  user: { email: string; role: string }
  items: Item[]
}

/** Admin item listing page */
export const ItemsPage: FC<ItemsPageProps> = ({ user, items }) => {
  return (
    <PanelLayout title="Items" user={user}>
      {/* Header */}
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-xl font-bold text-slate-900">All Items</h2>
          <p class="text-sm text-slate-500 mt-1">{items.length} total item{items.length !== 1 ? 's' : ''}</p>
        </div>
        <a href="/admin/items/new" class="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
          New Item
        </a>
      </div>

      {/* Table */}
      <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {items.length > 0 ? (
          <table class="w-full">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Title</th>
                <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Created</th>
                <th class="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              {items.map((item) => (
                <tr key={item.id} class="hover:bg-slate-50 transition-colors">
                  <td class="px-6 py-4">
                    <p class="text-sm font-medium text-slate-900">{item.title}</p>
                    <p class="text-xs text-slate-400 mt-0.5">/{item.slug}</p>
                  </td>
                  <td class="px-6 py-4">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700 capitalize">{item.type}</span>
                  </td>
                  <td class="px-6 py-4">
                    <span class={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${item.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{item.status}</span>
                  </td>
                  <td class="px-6 py-4 text-sm text-slate-500">{item.createdAt}</td>
                  <td class="px-6 py-4 text-right">
                    <div class="flex items-center justify-end gap-2">
                      <a href={`/admin/items/${item.id}/edit`} class="text-sm text-primary-600 hover:text-primary-700 font-medium">Edit</a>
                      <form method="post" action={`/admin/items/${item.id}/delete`}>
                        <button type="submit" class="text-sm text-red-500 hover:text-red-700 font-medium" onclick="return confirm('Delete this item?')">Delete</button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div class="text-center py-12">
            <p class="text-sm text-slate-500 mb-4">No items yet</p>
            <a href="/admin/items/new" class="text-sm text-primary-600 hover:text-primary-700 font-medium">Create your first item</a>
          </div>
        )}
      </div>
    </PanelLayout>
  )
}
