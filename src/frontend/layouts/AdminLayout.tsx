import type { FC, PropsWithChildren } from 'hono/jsx';
import { BaseLayout } from './BaseLayout';

interface AdminLayoutProps extends PropsWithChildren {
  title?: string;
  user: any;
}

export const AdminLayout: FC<AdminLayoutProps> = (props) => {
  return (
    <BaseLayout title={props.title || "Admin Dashboard"}>
      <div class="admin-wrapper">
        <aside class="sidebar">
          <div class="sidebar-header">
            <h2>HonoCMS <i class="fa-solid fa-cube"></i></h2>
          </div>
          <nav class="sidebar-nav">
            <a href="/admin" class="nav-link"><i class="fa-solid fa-gauge"></i> Dashboard</a>
            <a href="/" class="nav-link" target="_blank"><i class="fa-solid fa-globe"></i> View Site</a>
            <hr />
            <form action="/admin/logout" method="get" style="padding: 1rem;">
               <button type="submit" class="btn btn-ghost w-100"><i class="fa-solid fa-arrow-right-from-bracket"></i> Logout</button>
            </form>
          </nav>
        </aside>
        
        <div class="admin-main">
          <header class="topbar">
             <div class="topbar-left">
                <button class="menu-toggle" _="on click toggle .open on .sidebar"><i class="fa-solid fa-bars"></i></button>
                <h2>{props.title}</h2>
             </div>
             <div class="topbar-right">
                <span>Welcome, {props.user.name}</span>
             </div>
          </header>
          <main class="content">
            {props.children}
          </main>
        </div>
      </div>
    </BaseLayout>
  );
};
