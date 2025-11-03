import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { ISquadsRepositoryToken, SquadsRepository } from './storage/repositories/SquadsRepository';

@Module({
  providers: [
    PrismaService,
    {
      provide: ISquadsRepositoryToken,
      useClass: SquadsRepository
    }
  ],
  exports: [ISquadsRepositoryToken]
})
export class SquadsModule {}
