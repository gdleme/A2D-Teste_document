import { Module } from '@nestjs/common';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { ScopesController } from './http/scopes.controller';
import { ScopeRepository } from './repositories/implementations/ScopeRepository';
import { IScopesServiceToken, ScopesService } from './services';

@Module({
  imports: [JwtAuthModule],
  controllers: [ScopesController],
  providers: [
    PrismaService,
    {
      provide: 'IScopeRepository',
      useClass: ScopeRepository
    },
    {
      provide: IScopesServiceToken,
      useClass: ScopesService
    }
  ],
  exports: ['IScopeRepository']
})
export class ScopeModule {}
