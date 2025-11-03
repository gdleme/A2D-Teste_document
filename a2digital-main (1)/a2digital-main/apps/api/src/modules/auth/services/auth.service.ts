import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { JwtSignOptions } from '@nestjs/jwt';
import { render } from '@react-email/render';
import { LogEvents } from 'database';
import { LogService } from 'log';
import { MailService } from 'mail';
import type { User } from 'src/modules/users/entities/User.entity';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { AccessLink } from 'transactional';
import type { IAuthenticateResponseDTO, ITokenPayloadDTO } from '../dtos';

@Injectable()
export class AuthService {
  constructor(
    @Inject(JwtService)
    private readonly jwtService: JwtService,
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,
    @Inject(MailService)
    private readonly mailService: MailService,
    @Inject(LogService)
    private readonly logService: LogService
  ) {}

  async login(email: string): Promise<string> {
    const user = await this.usersRepository.findUserByEmail(email);

    if (!user) {
      throw new NotFoundException(`User with email = ${email} not found`);
    }

    const token = await this.generateToken(user, false);

    const decodedToken = await this.decodeToken(`Bearer ${token}`);
    const expirationDate = new Date(decodedToken.exp * 1000);

    await this.usersRepository.update(user.idNav, {
      magicHash: token,
      magicExpiration: expirationDate
    });

    const { WEB_URL } = process.env;

    const html = await render(
      AccessLink({
        fullName: user.name,
        expiration: process.env.JWT_EXPIRATION,
        link: `${WEB_URL}/auth/authenticate?token=${token}`
      }),
      {
        pretty: true
      }
    );

    const to = [
      {
        email: email,
        type: 'to'
      }
    ];

    try {
      await this.mailService.send({
        html,
        text: undefined,
        to,
        subject: 'Link de acesso - A2 Digital'
      });

      return token;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async generateToken(
    user: User,
    isAuthenticated: boolean,
    options?: JwtSignOptions
  ): Promise<string> {
    const payload = {
      sub: user.idNav,
      email: user.email,
      type: user.type,
      role: user.role,
      isAuthenticated
    };

    try {
      const token = this.jwtService.sign(payload, options);

      return token;
    } catch (error) {
      throw new BadRequestException(`Error generating token: ${error.message}`);
    }
  }

  async decodeToken(token: string): Promise<ITokenPayloadDTO> {
    const [bearer, jwtToken] = token.split(' ');

    if (bearer !== 'Bearer' || !jwtToken) {
      throw new BadRequestException('Invalid token');
    }

    try {
      const decodedToken = this.jwtService.verify(jwtToken);

      return decodedToken;
    } catch (error) {
      throw new BadRequestException(`Error decoding token: ${error.message}`);
    }
  }

  async authenticateUser(token: string): Promise<IAuthenticateResponseDTO | null> {
    const decodedToken = await this.decodeToken(token);
    const tokenWithoutBearer = token.slice(7);
    const expirationToken = new Date(decodedToken.exp * 1000);
    const currentDate = new Date();

    const user = await this.usersRepository.findUserByEmail(decodedToken.email);

    if (!user) {
      throw new NotFoundException(`User with email = ${decodedToken.email} not found`);
    }

    const refreshToken = await this.generateToken(user, true, {
      expiresIn: '1d'
    });

    if (decodedToken.isAuthenticated && user.magicHash === tokenWithoutBearer) {
      return {
        type: 'Bearer',
        token: tokenWithoutBearer,
        expires_at: expirationToken,
        refresh_token: refreshToken
      };
    }

    if (
      tokenWithoutBearer !== user.magicHash &&
      expirationToken > currentDate &&
      user.magicExpiration > currentDate
    ) {
      return {
        type: 'Bearer',
        token: user.magicHash,
        expires_at: user.magicExpiration,
        refresh_token: refreshToken
      };
    }

    if (user.magicHash !== tokenWithoutBearer || user.magicExpiration < currentDate) {
      return null;
    }

    const newToken = await this.generateToken(user, true);

    const decodedNewToken = await this.decodeToken(`Bearer ${newToken}`);
    const expirationDate = new Date(decodedNewToken.exp * 1000);

    await this.usersRepository.update(user.idNav, {
      magicHash: newToken,
      magicExpiration: expirationDate
    });

    await this.logLogin(user);

    return {
      type: 'Bearer',
      token: newToken,
      expires_at: expirationDate,
      refresh_token: refreshToken
    };
  }

  async logLogin(user: User): Promise<void> {
    const log = {
      userId: user.id,
      userName: user.name,
      companyId: user.company?.id,
      companyName: user.company?.name,
      event: LogEvents.LOGIN
    };

    await this.logService.createLog(log);
  }

  async disconnectUser(userId: string, token: string): Promise<void> {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    if (token !== user.magicHash) {
      throw new ConflictException('Invalid token');
    }

    await this.usersRepository.update(user.idNav, { magicHash: null, magicExpiration: null });
  }

  public async checkRefreshToken(body) {
    const refreshToken = body.refresh_token;

    if (!refreshToken) {
      throw new NotFoundException('User not found');
    }

    const email = this.jwtService.decode(refreshToken)['email'];
    const user = await this.usersRepository.findUserByEmail(email);

    if (!user) {
      throw new NotFoundException(`User with email = ${email} not found`);
    }

    try {
      this.jwtService.verify(refreshToken);
      return user;
    } catch (err) {
      if (err.name === 'JsonWebTokenError') {
        throw new UnauthorizedException('Invalid signature');
      }

      if (err.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Expired token');
      }

      throw new UnauthorizedException(err.name);
    }
  }
}
