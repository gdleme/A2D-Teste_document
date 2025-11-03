/* eslint-disable @typescript-eslint/no-unused-vars */
import { BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { ITokenPayloadDTO } from 'src/modules/auth/dtos';
import type { User } from 'src/modules/users/entities/User.entity';

class FakeJwtService extends JwtService {
  sign(payload: any, _options?: any): string {
    const now = new Date();
    const oneHourInMilliseconds = 60 * 60 * 1000; // Uma hora em milissegundos

    const iat = Math.floor(now.getTime() / 1000); // iat é o timestamp atual (em segundos)
    const exp = Math.floor((now.getTime() + oneHourInMilliseconds) / 1000); // exp é o timestamp atual + 1 hora (em segundos)

    const userToken: ITokenPayloadDTO = {
      sub: payload.idNav || payload.sub,
      email: payload.email,
      type: payload.type,
      role: payload.role,
      isAuthenticated: payload.isAuthenticated,
      iat,
      exp
    };

    const token = JSON.stringify(userToken);

    return token;
  }

  verify(token: string, _options?: any): any {
    try {
      const user = JSON.parse(token);

      return {
        sub: user.sub,
        email: user.email,
        type: user.type,
        role: user.role,
        iat: user.iat,
        exp: user.exp
      };
    } catch (error) {
      throw new BadRequestException('jwt malformed');
    }
  }

  generateExpiredToken(payload: User, isAuthenticated: boolean): string {
    const now = new Date();
    const oneHourInMilliseconds = 60 * 60 * 1000;

    const iat = Math.floor((now.getTime() - oneHourInMilliseconds) / 1000);
    const exp = Math.floor((now.getTime() - oneHourInMilliseconds / 2) / 1000);

    const userToken: ITokenPayloadDTO = {
      sub: payload.idNav,
      email: payload.email,
      type: payload.type,
      role: payload.role,
      isAuthenticated,
      iat,
      exp
    };

    const token = JSON.stringify(userToken);

    return token;
  }

  decode(token: string, _options?: any): any {
    try {
      const user = JSON.parse(token);

      return {
        sub: user.sub,
        email: user.email,
        type: user.type,
        role: user.role,
        iat: user.iat,
        exp: user.exp
      };
    } catch (error) {
      throw new BadRequestException('jwt malformed');
    }
  }
}

export { FakeJwtService };
