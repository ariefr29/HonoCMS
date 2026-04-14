import { BaseLayout } from '../../layouts/BaseLayout';

export const LoginPage = (props: { error?: string }) => {
    return (
        <BaseLayout title="Login Admin">
            <div class="min-h-screen bg-neutral-100 flex items-center justify-center p-4 font-sans text-neutral-800">
                <div class="bg-white p-8 rounded-lg shadow-sm border border-neutral-200 w-full max-w-sm">
                    <div class="text-center mb-6">
                         <h2 class="text-2xl font-semibold mb-1">HonoCMS</h2>
                         <p class="text-neutral-500 text-sm">Sign in to your admin panel</p>
                    </div>

                    {props.error && (
                        <div class="bg-red-50 text-red-600 border border-red-200 p-3 rounded-md mb-6 text-sm flex items-center gap-2">
                            <i class="fa-solid fa-triangle-exclamation"></i> {props.error}
                        </div>
                    )}

                    <form action="/admin/login" method="post" class="space-y-4">
                        <div>
                            <label for="email" class="block text-sm font-medium mb-1 text-neutral-700">Email</label>
                            <input type="email" id="email" name="email" class="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm" required placeholder="admin@example.com" />
                        </div>
                        <div>
                            <label for="password" class="block text-sm font-medium mb-1 text-neutral-700">Password</label>
                            <input type="password" id="password" name="password" class="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm" required placeholder="••••••••" />
                        </div>
                        <button type="submit" class="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-md transition-colors shadow-sm">
                            Sign In
                        </button>
                    </form>
                    <div class="text-center mt-6">
                       <a href="/" class="text-neutral-500 hover:text-neutral-700 text-sm transition-colors">&larr; Back to website</a>
                    </div>
                </div>
            </div>
        </BaseLayout>
    )
}
