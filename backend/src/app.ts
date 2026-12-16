import express, { ErrorRequestHandler } from 'express';
import { setPortfolioRoutes } from './routes/portfolioRoutes';

export function createApp(writeToken?: string) {
    const app = express();
    app.disable('x-powered-by');
    app.use((_req, res, next) => {
        res.set({
            'Cache-Control': 'no-store',
            'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
        });
        next();
    });

    setPortfolioRoutes(app, writeToken);
    app.use((_req, res) => {
        res.status(404).json({ message: 'Not found' });
    });

    // Never return parser details, submitted data, or a stack trace.
    const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
        const status = [400, 413, 415].includes(error.status) ? error.status : 500;
        res.status(status).json({ message: status === 500 ? 'Server error' : 'Invalid request' });
    };
    app.use(handleError);
    return app;
}
