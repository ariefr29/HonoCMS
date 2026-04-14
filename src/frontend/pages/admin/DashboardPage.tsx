import { AdminLayout } from '../../layouts/AdminLayout';

export const DashboardPage = ({ user }: { user: any }) => {
    return (
        <AdminLayout title="Dashboard" user={user}>
            <div class="dashboard-grid">
               <div class="stat-card">
                  <div class="stat-icon"><i class="fa-solid fa-users"></i></div>
                  <div class="stat-content">
                     <h3>Total Users</h3>
                     <p class="h2">1,234</p>
                  </div>
               </div>
               
               <div class="stat-card">
                  <div class="stat-icon bg-success"><i class="fa-solid fa-file-lines"></i></div>
                  <div class="stat-content">
                     <h3>Posts</h3>
                     <p class="h2">56</p>
                  </div>
               </div>

               <div class="stat-card">
                  <div class="stat-icon bg-warning"><i class="fa-solid fa-eye"></i></div>
                  <div class="stat-content">
                     <h3>Views</h3>
                     <p class="h2">8.9k</p>
                  </div>
               </div>
            </div>

            <div class="card mt-4">
               <div class="card-header">
                  <h3>Recent Activity</h3>
               </div>
               <div class="card-body">
                  <p class="text-muted">Welcome to your new backend dashboard!</p>
               </div>
            </div>
        </AdminLayout>
    )
}
