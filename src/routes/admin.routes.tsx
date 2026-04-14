import { Hono } from 'hono';
import { setCookie, getCookie } from 'hono/cookie';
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

adminRoutes.post('/login', async (c) => {
    const body = await c.req.parseBody();
    const email = body.email as string;
    const password = body.password as string;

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
