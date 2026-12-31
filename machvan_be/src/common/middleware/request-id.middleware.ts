import { Logger } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

const logger = new Logger('HTTP');

export function requestId(response: Response): string {
  const current = response.getHeader('X-Request-ID');
  if (typeof current === 'string') return current;
  const id = randomUUID();
  if (!response.headersSent) response.setHeader('X-Request-ID', id);
  return id;
}

export function requestIdMiddleware(req: Request, res: Response, next: NextFunction) {
  const id = requestId(res);
  const start = process.hrtime.bigint();
  res.once('finish', () => {
    // Log the matched route template, not query strings, body, tokens or identifiers.
    logger.log(
      JSON.stringify({
        request_id: id,
        method: req.method,
        route: typeof req.route?.path === 'string' ? req.route.path : 'unmatched',
        statusCode: res.statusCode,
        duration_ms: Math.round(Number(process.hrtime.bigint() - start) / 1e6),
      }),
    );
  });
  next();
}
