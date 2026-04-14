import type { FC, PropsWithChildren } from 'hono/jsx';
import { BaseLayout } from './BaseLayout';

export const PublicLayout: FC<PropsWithChildren<{ title?: string }>> = (props) => {
  return (
    <BaseLayout title={props.title}>
      <header class="public-navbar">
        <div class="container nav-inner">
            <a href="/" class="brand">🚀 Starterkit</a>
            <nav class="nav-links">
               <a href="/">Home</a>
               <a href="/admin/login" class="btn btn-outline">Admin CMS</a>
            </nav>
        </div>
      </header>
      
      <main class="public-main">
        {props.children}
      </main>

      <footer class="public-footer">
         <div class="container">
           <p>&copy; {new Date().getFullYear()} Hono CMS Starterkit. Build Fast.</p>
         </div>
      </footer>
    </BaseLayout>
  );
};
