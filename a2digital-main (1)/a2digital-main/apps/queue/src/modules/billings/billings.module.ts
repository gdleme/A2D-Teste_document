import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import {
  BillingsRepository,
  IBillingsRepositoryToken
} from './storage/repositories/BillingsRepository';

@Module({
  providers: [
    PrismaService,
    {
      provide: IBillingsRepositoryToken,
      useClass: BillingsRepository
    }
  ],

  exports: [IBillingsRepositoryToken]
})
export class BillingsModule {}
