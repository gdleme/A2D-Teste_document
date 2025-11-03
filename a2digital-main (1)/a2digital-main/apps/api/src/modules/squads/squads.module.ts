import { Module } from '@nestjs/common';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { SquadsController } from './http/squads.controller';
import { ISquadsServiceToken, SquadsService } from './services';
import { ISquadsRepositoryToken, SquadsRepository } from './storage/repositories';

@Module({
  imports: [JwtAuthModule],
  controllers: [SquadsController],
  providers: [
    PrismaService,
    {
      provide: ISquadsRepositoryToken,
      useClass: SquadsRepository
    },

    {
      provide: ISquadsServiceToken,
      useClass: SquadsService
    }
  ]
})
export class SquadsModule {}
