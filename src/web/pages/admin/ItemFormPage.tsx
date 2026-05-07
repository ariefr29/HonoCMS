import type { FC } from 'hono/jsx'
import { PanelLayout } from '../../layouts/PanelLayout'
import type { Item } from '../../../core/schemas/db'

type ItemFormPageProps = {
  user: { email: string; role: string }
  item?: Item | null
  error?: string
}

/** Create / Edit item form */
export const ItemFormPage: FC<ItemFormPageProps> = ({ user, item, error }) => {
  const isEdit = !!item
  const pageTitle = isEdit ? `Edit: ${item!.title}` : 'New Item'
  const action = isEdit ? `/admin/items/${item!.id}/edit` : '/admin/items'

  return (
    <PanelLayout title={pageTitle} user={user}>
      <div class="max-w-2xl">
        <div class="bg-white rounded-xl border border-slate-200 p-6">
          <h2 class="text-lg font-semibold text-slate-900 mb-6">{pageTitle}</h2>

          {error && (
            <div class="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
          )}

          <form method="post" action={action} x-data="{ loading: false }" x-on:submit="loading = true">
            <div class="space-y-5">
              {/* Title */}
              <div>
                <label for="title" class="block text-sm font-medium text-slate-700 mb-1.5">Title</label>
                <input type="text" id="title" name="title" required maxlength={255} value={item?.title ?? ''} placeholder="Enter item title" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors" />
              </div>

              {/* Type */}
              <div>
                <label for="type" class="block text-sm font-medium text-slate-700 mb-1.5">Type</label>
                <select id="type" name="type" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors">
                  <option value="post" selected={item?.type === 'post' || !item}>Post</option>
                  <option value="product" selected={item?.type === 'product'}>Product</option>
                  <option value="page" selected={item?.type === 'page'}>Page</option>
                </select>
              </div>

              {/* Content */}
              <div>
                <label for="content" class="block text-sm font-medium text-slate-700 mb-1.5">Content</label>
                <textarea id="content" name="content" rows={8} placeholder="Write your content here..." class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-y">{item?.content ?? ''}</textarea>
              </div>

              {/* Status */}
              <div>
                <label for="status" class="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
                <select id="status" name="status" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors">
                  <option value="draft" selected={item?.status === 'draft' || !item}>Draft</option>
                  <option value="published" selected={item?.status === 'published'}>Published</option>
                </select>
              </div>
            </div>

            {/* Actions */}
            <div class="flex items-center gap-3 mt-8 pt-6 border-t border-slate-200">
              <button type="submit" class="px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50" x-bind:disabled="loading">
                <span x-show="!loading">{isEdit ? 'Update Item' : 'Create Item'}</span>
                <span x-show="loading" style="display: none;">Saving...</span>
              </button>
              <a href="/admin/items" class="px-6 py-2.5 text-slate-600 font-medium rounded-lg hover:bg-slate-100 transition-colors">Cancel</a>
            </div>
          </form>
        </div>
      </div>
    </PanelLayout>
  )
}
