import { Module } from '@nestjs/common';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { ProtocolsController } from './http/protocols.controller';
import { IProtocolsServiceToken, ProtocolsService } from './services';
import { IProtocolsRepositoryToken, ProtocolsRepository } from './storage/repositories';

@Module({
  imports: [JwtAuthModule],
  controllers: [ProtocolsController],
  providers: [
    PrismaService,
    {
      provide: IProtocolsRepositoryToken,
      useClass: ProtocolsRepository
    },
    {
      provide: IProtocolsServiceToken,
      useClass: ProtocolsService
    }
  ]
})
export class ProtocolsModule {}
