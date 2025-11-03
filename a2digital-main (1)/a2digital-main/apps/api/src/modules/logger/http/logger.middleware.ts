import { Injectable, Logger, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger(LoggerMiddleware.name);
  use(req: Request, res: Response, next: NextFunction) {
    const method = req.method;
    const url = req.originalUrl;

    this.logger.debug(`Request: ${JSON.stringify({ method, url })}`);

    return next();
  }
}
