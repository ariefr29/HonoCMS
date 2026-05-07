import type { FC } from 'hono/jsx'

type PanelLayoutProps = {
  children: any
  title?: string
  user?: { email: string; role: string } | null
}

/** Sidebar-based admin panel layout */
export const PanelLayout: FC<PanelLayoutProps> = ({ children, title, user }) => {
  return (
    <div class="flex min-h-screen bg-surface-50" x-data="{ sidebarOpen: true }">
      {/* ── Sidebar ── */}
      <aside
        class="fixed inset-y-0 left-0 z-40 w-64 bg-surface-900 text-white transform transition-transform duration-200 ease-in-out lg:translate-x-0"
        x-bind:class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
      >
        {/* Sidebar Header */}
        <div class="flex items-center gap-3 px-6 h-16 border-b border-surface-800">
          <div class="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">H</span>
          </div>
          <span class="text-lg font-semibold">HonoCMS</span>
        </div>

        {/* Navigation */}
        <nav class="px-4 py-6 space-y-1">
          <a href="/admin" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-surface-800 hover:text-white transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            Dashboard
          </a>
          <a href="/admin/items" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-surface-800 hover:text-white transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            Items
          </a>
        </nav>

        {/* User Info (Bottom) */}
        <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-surface-800">
          <div class="flex items-center gap-3 px-2">
            <div class="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-sm font-medium">
              {user?.email?.charAt(0).toUpperCase() ?? 'U'}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-white truncate">{user?.email ?? 'User'}</p>
              <p class="text-xs text-slate-400">{user?.role ?? 'USER'}</p>
            </div>
          </div>
          <a href="/auth/logout" class="mt-3 flex items-center justify-center gap-2 w-full px-3 py-2 text-sm text-slate-400 hover:text-red-400 hover:bg-surface-800 rounded-lg transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Logout
          </a>
        </div>
      </aside>

      {/* ── Main Area ── */}
      <div class="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div class="flex items-center justify-between px-6 h-16">
            {/* Mobile Toggle */}
            <button
              class="lg:hidden p-2 text-slate-500 hover:text-slate-700 rounded-lg"
              x-on:click="sidebarOpen = !sidebarOpen"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 class="text-lg font-semibold text-slate-900">{title ?? 'Dashboard'}</h1>
            <div></div>
          </div>
        </header>

        {/* Page Content */}
        <main class="p-6">
          {children}
        </main>
      </div>

      {/* ── Mobile Overlay ── */}
      <div
        class="fixed inset-0 bg-black/50 z-30 lg:hidden"
        x-show="sidebarOpen"
        x-on:click="sidebarOpen = false"
        x-transition:enter="transition ease-out duration-200"
        x-transition:enter-start="opacity-0"
        x-transition:enter-end="opacity-100"
        x-transition:leave="transition ease-in duration-150"
        x-transition:leave-start="opacity-100"
        x-transition:leave-end="opacity-0"
        style="display: none;"
      ></div>
    </div>
  )
}
