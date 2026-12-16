import { timingSafeEqual } from 'node:crypto';
import { Application, json, RequestHandler } from 'express';
import PortfolioController from '../controllers/portfolioController';
import { PortfolioService } from '../services/portfolioService';

function requireWriteAccess(token: string): RequestHandler {
    const expected = Buffer.from(`Bearer ${token}`);
    return (req, res, next) => {
        const presented = Buffer.from(req.get('authorization') ?? '');
        if (presented.length !== expected.length || !timingSafeEqual(presented, expected)) {
            res.set('WWW-Authenticate', 'Bearer').status(401).json({ message: 'Unauthorized' });
            return;
        }
        if (!req.is('application/json')) {
            res.status(415).json({ message: 'Expected JSON' });
            return;
        }
        next();
    };
}

export function setPortfolioRoutes(app: Application, token?: string) {
    const controller = new PortfolioController(new PortfolioService());
    app.get('/api/portfolio', controller.getPortfolio.bind(controller));

    // Register writes only when explicitly configured. Authenticate before parsing.
    if (token && /^[A-Za-z0-9._~+/-]{32,256}={0,2}$/.test(token)) {
        app.post('/api/portfolio/projects', requireWriteAccess(token),
            json({ limit: '16kb', inflate: false }), controller.createProject.bind(controller));
    }
}
