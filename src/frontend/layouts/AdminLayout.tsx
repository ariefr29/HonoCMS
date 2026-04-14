import type { FC, PropsWithChildren } from 'hono/jsx';
import { BaseLayout } from './BaseLayout';

interface AdminLayoutProps extends PropsWithChildren {
  title?: string;
  user: any;
}

export const AdminLayout: FC<AdminLayoutProps> = (props) => {
  return (
    <BaseLayout title={props.title || "Admin Dashboard"}>
      <div class="flex min-h-screen bg-neutral-100 font-sans text-neutral-800">
        {/* Sidebar */}
        <aside class="w-64 bg-neutral-900 text-neutral-300 flex flex-col shrink-0 hidden md:flex transition-all duration-300 transform">
          <div class="h-14 flex items-center px-4 bg-neutral-950 text-white font-bold text-lg border-b border-neutral-800">
            HonoCMS <i class="fa-solid fa-cube ml-2 text-primary-500"></i>
          </div>
          <nav class="flex-1 py-4 flex flex-col gap-1 overflow-y-auto">
            <a href="/admin" class="px-4 py-2 hover:bg-neutral-800 hover:text-white flex items-center gap-3 transition-colors bg-neutral-800 text-white border-l-4 border-primary-500">
                <i class="fa-solid fa-gauge w-5 text-center"></i> Dashboard
            </a>
            <a href="/" class="px-4 py-2 hover:bg-neutral-800 hover:text-white flex items-center gap-3 transition-colors border-l-4 border-transparent" target="_blank">
                <i class="fa-solid fa-globe w-5 text-center"></i> View Site
            </a>
            <hr class="my-3 border-neutral-800" />
            
            <form action="/admin/logout" method="get" class="mt-auto p-4">
               <button type="submit" class="w-full text-left px-4 py-2 hover:bg-neutral-800 hover:text-white flex items-center gap-3 transition-colors rounded text-neutral-400">
                   <i class="fa-solid fa-arrow-right-from-bracket w-5 text-center"></i> Logout
               </button>
            </form>
          </nav>
        </aside>
        
        {/* Main Content */}
        <div class="flex-1 flex flex-col min-w-0">
          {/* Topbar */}
          <header class="h-14 bg-white border-b border-neutral-200 flex items-center justify-between px-4 sm:px-6 shadow-sm shrink-0">
             <div class="flex items-center gap-4">
                <button class="md:hidden text-neutral-500 hover:text-neutral-700">
                    <i class="fa-solid fa-bars text-xl"></i>
                </button>
                <h2 class="text-xl font-semibold text-neutral-800 hidden sm:block">{props.title}</h2>
             </div>
             <div class="flex items-center gap-4">
                <span class="text-sm text-neutral-600 font-medium">Howdy, {props.user.name}</span>
                <div class="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center font-bold text-sm">
                    {props.user.name.charAt(0).toUpperCase()}
                </div>
             </div>
          </header>
          
          {/* Main Area */}
          <main class="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            {props.title && <h1 class="text-2xl font-normal text-neutral-800 mb-6 sm:hidden">{props.title}</h1>}
            {props.children}
          </main>
        </div>
      </div>
    </BaseLayout>
  );
};
