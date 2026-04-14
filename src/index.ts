import { serve } from '@hono/node-server';
import app from './app';

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

if (process.env.NODE_ENV !== 'production') {
    console.log(`🚀 Starting local server on http://localhost:${port}`);
    serve({
        fetch: app.fetch,
        port
    });
}

// Export for Vercel Serverless
export default app;
