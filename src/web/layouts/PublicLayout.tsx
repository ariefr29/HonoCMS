import type { FC } from 'hono/jsx'

type PublicLayoutProps = {
  children: any
}

/** Clean public-facing layout with header and footer */
export const PublicLayout: FC<PublicLayoutProps> = ({ children }) => {
  return (
    <div class="flex flex-col min-h-screen">
      {/* ── Header ── */}
      <header class="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" class="flex items-center gap-2 group">
              <div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                <span class="text-white font-bold text-sm">H</span>
              </div>
              <span class="text-lg font-semibold text-slate-900">HonoCMS</span>
            </a>

            {/* Navigation */}
            <nav class="flex items-center gap-6">
              <a href="/" class="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
                Home
              </a>
              <a href="/auth/login" class="text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-lg transition-colors shadow-sm">
                Login
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main class="flex-1">
        {children}
      </main>

      {/* ── Footer ── */}
      <footer class="border-t border-slate-200 bg-white">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p class="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} HonoCMS. Built with Hono &amp; Cloudflare.
            </p>
            <div class="flex items-center gap-4">
              <a href="https://hono.dev" target="_blank" rel="noopener" class="text-sm text-slate-400 hover:text-primary-600 transition-colors">
                Hono
              </a>
              <a href="https://pages.cloudflare.com" target="_blank" rel="noopener" class="text-sm text-slate-400 hover:text-primary-600 transition-colors">
                Cloudflare Pages
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
