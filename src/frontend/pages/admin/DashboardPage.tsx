import { AdminLayout } from '../../layouts/AdminLayout';

export const DashboardPage = ({ user }: { user: any }) => {
    return (
        <AdminLayout title="Dashboard" user={user}>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
               {/* Stat Card */}
               <div class="bg-white border border-neutral-200 shadow-sm flex items-center p-5">
                  <div class="w-12 h-12 rounded bg-indigo-50 text-indigo-600 flex justify-center items-center text-xl shrink-0">
                      <i class="fa-solid fa-users"></i>
                  </div>
                  <div class="ml-4">
                     <h3 class="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Total Users</h3>
                     <p class="text-2xl font-light text-neutral-800">1,234</p>
                  </div>
               </div>
               
               {/* Stat Card */}
               <div class="bg-white border border-neutral-200 shadow-sm flex items-center p-5">
                  <div class="w-12 h-12 rounded bg-emerald-50 text-emerald-600 flex justify-center items-center text-xl shrink-0">
                      <i class="fa-solid fa-file-lines"></i>
                  </div>
                  <div class="ml-4">
                     <h3 class="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Posts</h3>
                     <p class="text-2xl font-light text-neutral-800">56</p>
                  </div>
               </div>

               {/* Stat Card */}
               <div class="bg-white border border-neutral-200 shadow-sm flex items-center p-5">
                  <div class="w-12 h-12 rounded bg-amber-50 text-amber-600 flex justify-center items-center text-xl shrink-0">
                      <i class="fa-solid fa-eye"></i>
                  </div>
                  <div class="ml-4">
                     <h3 class="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Views</h3>
                     <p class="text-2xl font-light text-neutral-800">8.9k</p>
                  </div>
               </div>
            </div>

            <div class="mt-8 bg-white border border-neutral-200 shadow-sm">
               <div class="px-6 py-4 border-b border-neutral-200">
                  <h3 class="text-base font-semibold text-neutral-800">Recent Activity</h3>
               </div>
               <div class="p-6 text-neutral-600">
                  <p>Welcome to your new Tailwind-powered backend dashboard!</p>
               </div>
            </div>
        </AdminLayout>
    )
}
