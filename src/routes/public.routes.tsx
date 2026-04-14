import { Hono } from 'hono';
import { HomePage } from '../frontend/pages/public/HomePage';

export const publicRoutes = new Hono();

publicRoutes.get('/', (c) => {
    return c.html(<HomePage />);
});
