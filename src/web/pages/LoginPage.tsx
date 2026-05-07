import type { FC } from 'hono/jsx'
import { PublicLayout } from '../layouts/PublicLayout'

type LoginPageProps = {
  error?: string
}

/** Login page with Alpine.js form interactivity */
export const LoginPage: FC<LoginPageProps> = ({ error }) => {
  return (
    <PublicLayout>
      <div class="min-h-[80vh] flex items-center justify-center px-4">
        <div class="w-full max-w-md">
          <div class="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
            <div class="text-center mb-8">
              <div class="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                <span class="text-white font-bold text-lg">H</span>
              </div>
              <h1 class="text-2xl font-bold text-slate-900">Welcome back</h1>
              <p class="text-sm text-slate-500 mt-1">Sign in to your account</p>
            </div>

            {error && (
              <div class="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                {error}
              </div>
            )}

            <form method="post" action="/auth/login" x-data="{ loading: false }" x-on:submit="loading = true">
              <div class="space-y-4">
                <div>
                  <label for="email" class="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
                  <input type="email" id="email" name="email" required placeholder="you@example.com" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors" />
                </div>
                <div>
                  <label for="password" class="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                  <input type="password" id="password" name="password" required minlength={6} placeholder="••••••••" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors" />
                </div>
              </div>
              <button type="submit" class="w-full mt-6 px-4 py-2.5 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50" x-bind:disabled="loading">
                <span x-show="!loading">Sign in</span>
                <span x-show="loading" style="display: none;">Signing in...</span>
              </button>
            </form>

            <p class="mt-6 text-center text-sm text-slate-500">
              Don't have an account?{' '}
              <a href="/auth/register" class="text-primary-600 hover:text-primary-700 font-medium">Create one</a>
            </p>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
