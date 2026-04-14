import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { serveStatic } from '@hono/node-server/serve-static';
import { routes } from './routes';
import { csrf } from 'hono/csrf';

const app = new Hono();

// Global Middleware
app.use('*', logger());
app.use('*', csrf({ origin: '*' })); // Customize origin in production

// Static files (local dev)
app.use('/css/*', serveStatic({ root: './public' }));
app.use('/js/*', serveStatic({ root: './public' }));
app.use('/images/*', serveStatic({ root: './public' }));

// Mount all routes
app.route('/', routes);

// 404 Handler
app.notFound((c) => {
    return c.html(
        `<!doctype html><html><head><title>404 Not Found</title></head><body><h1>404 Not Found</h1><a href="/">Go Home</a></body></html>`,
        404
    );
});

// Error Handler
app.onError((err, c) => {
    console.error(`[ERROR]`, err);
    return c.html(
        `<!doctype html><html><head><title>500 Internal Error</title></head><body><h1>Something went wrong</h1></body></html>`,
        500
    );
});

export default app;
