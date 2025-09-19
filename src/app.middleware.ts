import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction } from 'express';

@Injectable()
export class LoggerMiddlewareApp implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Request send....');
    next();
  }
}
export class LoggerMiddlewareCat implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Request cat ...');
    next();
  }
}
