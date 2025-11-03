import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import {
  IProtocolsRepositoryToken,
  ProtocolsRepository
} from './storage/repositories/ProtocolsRepository';

@Module({
  providers: [
    PrismaService,
    {
      provide: IProtocolsRepositoryToken,
      useClass: ProtocolsRepository
    }
  ],
  exports: [IProtocolsRepositoryToken]
})
export class ProtocolsModule {}
