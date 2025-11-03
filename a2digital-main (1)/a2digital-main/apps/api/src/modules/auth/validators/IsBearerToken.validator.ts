import { Injectable, UnauthorizedException } from '@nestjs/common';
import {
  type ValidationOptions,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
  registerDecorator
} from 'class-validator';
import * as jwt from 'jsonwebtoken';

@Injectable()
@ValidatorConstraint({ async: true })
export class IsBearerTokenValidator implements ValidatorConstraintInterface {
  async validate(bearerToken: string): Promise<boolean> {
    if (!bearerToken || !bearerToken.startsWith('Bearer ')) {
      return false;
    }

    const jwtToken = bearerToken.slice(7);

    try {
      await jwt.verify(jwtToken, process.env.JWT_SECRET, {
        maxAge: process.env.JWT_EXPIRATION
      });

      return true;
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
  }
}

export function IsBearerToken(validationOptions: ValidationOptions) {
  return (object: Record<string, any>, propertyName: string) => {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsBearerTokenValidator
    });
  };
}
