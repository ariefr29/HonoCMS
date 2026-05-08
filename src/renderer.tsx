import { jsxRenderer } from 'hono/jsx-renderer'

/** Extend Hono's renderer props to support a `title` field */
declare module 'hono' {
  interface ContextRenderer {
    (content: string | Promise<string>, props?: { title?: string }): Response | Promise<Response>
  }
}

/**
 * Global JSX Renderer middleware.
 * Provides the base HTML shell with Tailwind CSS (CDN) and Alpine.js (CDN).
 * All pages rendered via `c.render()` will be wrapped in this layout.
 */
export const renderer = jsxRenderer(
  ({ children, title }) => {
    return (
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>{title ?? 'HonoCMS'}</title>
          <meta name="description" content="HonoCMS — Hono Fullstack Modular Starterkit" />
          {/* Tailwind CSS CDN */}
          <script src="https://cdn.tailwindcss.com"></script>
          {/* Alpine.js CDN */}
          <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
          {/* Custom Tailwind Config */}
          <script dangerouslySetInnerHTML={{ __html: `
            window.tailwind.config = {
              darkMode: 'class',
              theme: {
                extend: {
                  colors: {
                    primary: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e' },
                    surface: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 800: '#1e293b', 900: '#0f172a', 950: '#020617' }
                  }
                }
              }
            }
          ` }} />
          {/* Global Styles */}
          <style dangerouslySetInnerHTML={{ __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
            body { font-family: 'Inter', system-ui, -apple-system, sans-serif; }
          ` }} />
        </head>
        <body class="bg-surface-50 text-slate-800 min-h-screen antialiased">
          {children}
        </body>
      </html>
    )
  },
  { docType: true }
)
