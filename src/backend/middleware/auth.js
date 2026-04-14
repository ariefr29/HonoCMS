import { createMiddleware } from 'hono/factory';
import { getCookie } from 'hono/cookie';
import { AuthService } from '../services/auth.service';
export const requireAuth = createMiddleware(async (c, next) => {
    const token = getCookie(c, 'session_token');
    if (!token) {
        if (c.req.header('HX-Request') === 'true') {
            c.header('HX-Redirect', '/admin/login');
            return c.body(null, 401);
        }
        return c.redirect('/admin/login');
    }
    const user = await AuthService.validateSession(token);
    if (!user) {
        if (c.req.header('HX-Request') === 'true') {
            c.header('HX-Redirect', '/admin/login');
            return c.body(null, 401);
        }
        return c.redirect('/admin/login');
    }
    c.set('user', user);
    await next();
});
export const requireAdmin = createMiddleware(async (c, next) => {
    const user = c.get('user');
    if (!user || user.role !== 'admin') {
        return c.html('Forbidden', 403);
    }
    await next();
});
