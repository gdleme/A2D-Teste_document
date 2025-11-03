import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { XlsxModule } from 'src/shared/xlsx/xlsx.module';
import { InstitutionModule } from '../institutions/institution.module';
import { LicenseController } from './http/controllers/License.controller';
import { LicenseFormatter } from './http/formatters/LicenseFormatter/License.formatter';
import { ILicensesRepositoryToken } from './repositories/LicensesRepository/ILicensesRepository';
import { LicensesRepository } from './repositories/LicensesRepository/implementations/LicensesRepository';
import {
  BulkCreateLicenseService,
  IBulkCreateLicenseServiceToken
} from './services/BulkCreateLicenseService';
import { CreateLicenseService, ICreateLicenseServiceToken } from './services/CreateLicenseService';
import { DeleteLicenseService, IDeleteLicenseServiceToken } from './services/DeleteLicenseService';
import {
  FindAllLicensesService,
  IFindAllLicensesServiceToken
} from './services/FindAllLicensesService';
import {
  FindLicenseByIdService,
  IFindLicenseByIdServiceToken
} from './services/FindLicenseByIdService';
import { IUpdateLicenseServiceToken, UpdateLicenseService } from './services/UpdateLicenseService';

@Module({
  imports: [InstitutionModule, XlsxModule],
  controllers: [LicenseController],
  providers: [
    PrismaService,
    LicenseFormatter,
    {
      provide: ILicensesRepositoryToken,
      useClass: LicensesRepository
    },
    {
      provide: ICreateLicenseServiceToken,
      useClass: CreateLicenseService
    },
    {
      provide: IBulkCreateLicenseServiceToken,
      useClass: BulkCreateLicenseService
    },
    {
      provide: IFindAllLicensesServiceToken,
      useClass: FindAllLicensesService
    },
    {
      provide: IUpdateLicenseServiceToken,
      useClass: UpdateLicenseService
    },
    {
      provide: IDeleteLicenseServiceToken,
      useClass: DeleteLicenseService
    },
    {
      provide: IFindLicenseByIdServiceToken,
      useClass: FindLicenseByIdService
    }
  ],
  exports: [ILicensesRepositoryToken]
})
export class LicenseModule {}
