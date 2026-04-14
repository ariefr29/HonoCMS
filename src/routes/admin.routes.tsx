import { Hono } from 'hono';
import { setCookie, getCookie } from 'hono/cookie';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { requireAuth } from '../backend/middleware/auth';
import { AuthService } from '../backend/services/auth.service';
import { LoginPage } from '../frontend/pages/admin/LoginPage';
import { DashboardPage } from '../frontend/pages/admin/DashboardPage';

type Env = {
  Variables: {
    user: Awaited<ReturnType<typeof AuthService.validateSession>>;
  }
};

export const adminRoutes = new Hono<Env>();

// Auth Routes (Unprotected)
adminRoutes.get('/login', (c) => {
    const error = c.req.query('error');
    return c.html(<LoginPage error={error} />);
});

const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(1, 'Password tidak boleh kosong')
});

adminRoutes.post('/login', zValidator('form', loginSchema, (result, c) => {
    if (!result.success) {
        // Simple error feedback string mapping
        const errMessage = result.error.issues.map(i => i.message).join('. ');
        return c.redirect(`/admin/login?error=${encodeURIComponent(errMessage)}`);
    }
}), async (c) => {
    // We get validated and typed data out of the valid payload implicitly via c.req.valid('form')
    const { email, password } = c.req.valid('form');

    const token = await AuthService.login(email, password);

    if (!token) {
        return c.redirect('/admin/login?error=Invalid credentials');
    }

    setCookie(c, 'session_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return c.redirect('/admin');
});

adminRoutes.get('/logout', async (c) => {
    const token = getCookie(c, 'session_token');
    if (token) {
        await AuthService.logout(token);
    }
    setCookie(c, 'session_token', '', { maxAge: 0, path: '/' });
    return c.redirect('/admin/login');
});

// Protected Routes Array
adminRoutes.use('/*', requireAuth);

adminRoutes.get('/', (c) => {
    const user = c.get('user');
    return c.html(<DashboardPage user={user} />);
});
