import type { FC, PropsWithChildren } from 'hono/jsx';
import { BaseLayout } from './BaseLayout';

export const PublicLayout: FC<PropsWithChildren<{ title?: string }>> = (props) => {
  return (
    <BaseLayout title={props.title}>
      <div class="min-h-screen flex flex-col font-sans text-neutral-800 bg-white">
          <header class="bg-white border-b border-neutral-200 sticky top-0 z-50">
            <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                <a href="/" class="font-bold text-xl tracking-tight text-neutral-900">🚀 Starterkit</a>
                <nav class="flex items-center gap-6 text-sm font-medium text-neutral-600">
                   <a href="/" class="hover:text-neutral-900 transition-colors">Home</a>
                   <a href="/admin/login" class="border border-neutral-300 px-4 py-2 rounded-md hover:bg-neutral-50 hover:text-neutral-900 transition-colors">Admin CMS</a>
                </nav>
            </div>
          </header>
          
          <main class="flex-1 w-full">
            {props.children}
          </main>

          <footer class="bg-neutral-50 border-t border-neutral-200 py-8">
             <div class="max-w-6xl mx-auto px-4 text-center text-sm text-neutral-500">
               <p>&copy; {new Date().getFullYear()} Hono CMS Starterkit. Build Fast.</p>
             </div>
          </footer>
      </div>
    </BaseLayout>
  );
};
