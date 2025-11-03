import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { InstitutionsController } from './http/controllers/Institution.controller';
import { InstitutionFormatter } from './http/formatters/Institution.formatter';
import { IInstitutionsRepositoryToken } from './repositories/IInstitutions.repository';
import { InstitutionsRepository } from './repositories/implementations/Institutions.repository';
import {
  FindAllInstitutionsService,
  IFindAllInstitutionsServiceToken
} from './services/FindAllInstitutionsService';

@Module({
  controllers: [InstitutionsController],
  providers: [
    PrismaService,
    InstitutionFormatter,
    {
      provide: IInstitutionsRepositoryToken,
      useClass: InstitutionsRepository
    },

    {
      provide: IFindAllInstitutionsServiceToken,
      useClass: FindAllInstitutionsService
    }
  ],
  exports: [IInstitutionsRepositoryToken]
})
export class InstitutionModule {}
