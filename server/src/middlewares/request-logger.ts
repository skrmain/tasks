import { RequestHandler } from 'express';
import { log } from '../utils/logger.js';

export const requestLoggerMiddleware: RequestHandler = (req, res, next): void => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const timestamp = new Date(start);
        log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`, { timestamp });
    });

    next();
};
