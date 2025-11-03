// user-type.middleware.ts

import { Injectable, type NestMiddleware, UnauthorizedException } from '@nestjs/common';
import type { UserTypes } from 'database';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class UserTypesMiddleware implements NestMiddleware {
  constructor() {}

  use(allowedProfiles: UserTypes[]) {
    return (req: Request, res: Response, next: NextFunction) => {
      const user = req.user;

      if (user && allowedProfiles.includes(user.type)) {
        next();
      } else {
        throw new UnauthorizedException('Access denied');
      }
    };
  }
}
