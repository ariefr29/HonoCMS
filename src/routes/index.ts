import { Hono } from 'hono';
import { publicRoutes } from './public.routes';
import { adminRoutes } from './admin.routes';
import { apiRoutes } from './api.routes';

export const routes = new Hono();

routes.route('/', publicRoutes);
routes.route('/admin', adminRoutes);
routes.route('/api', apiRoutes);
