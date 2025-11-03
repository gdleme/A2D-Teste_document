import { Module, forwardRef } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LogModule } from 'log';
import { MailModule } from 'mail';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { UserModule } from '../users/user.module';
import { AuthController } from './http/auth.controller';
import { AuthService } from './services/auth.service';

@Module({
  imports: [ConfigModule.forRoot({}), JwtAuthModule, UserModule, MailModule, LogModule],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
