import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpStatus,
  Inject,
  NotFoundException,
  Post,
  Query,
  Req,
  Res
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import type { AuthenticateValidator } from '../validators/authenticate.validator';
import type { LoginValidator } from '../validators/login.validator';

@Controller('auth')
export class AuthController {
  constructor(@Inject(AuthService) private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() { email }: LoginValidator, @Res() res: Response) {
    const token = await this.authService.login(email);

    if (!token) {
      throw new NotFoundException(`User with email = ${email} not found`);
    }

    return res.status(HttpStatus.OK).end();
  }

  @Post('refresh')
  async refresh(@Body() body) {
    const payload = await this.authService.checkRefreshToken(body);

    const token = await this.authService.generateToken(payload, true);

    return { token };
  }

  @Post('disconnect')
  async disconnect(@Req() req: Request, @Body() body: { token: string }) {
    const { user } = req;

    await this.authService.disconnectUser(user.idNav, body.token);

    return { message: 'user disconnected' };
  }

  @Get('authenticate')
  async authenticate(@Query() { token }: AuthenticateValidator) {
    const authenticated = await this.authService.authenticateUser(token);

    if (!authenticated) {
      throw new BadRequestException('Invalid token');
    }

    return authenticated;
  }
}
