import { Module, forwardRef } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import { ClientsModule, Transport } from '@nestjs/microservices';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { UserModule } from '../users/user.module';
import { CompanyFormatter } from './helpers/CompanyFormatter/company.formatter';
import { CompanyDepartmentFormatter } from './helpers/companyDepartment.formatter';
import { CompanyDepartmentsFormatter } from './helpers/companyDepartments.formatter';
import { CompanyController } from './http/CompanyController/company.controller';
import { CompanyDepartmentController } from './http/CompanyDepartmentController/companyDepartment.controller';
import { CompaniesRepository } from './repositories/CompaniesRepository/implementations/Companies.repository';
import { CompanyDepartmentsRepository } from './repositories/CompanyDepartmentsRepository/implementations/CompanyDepartments.repository';
import { CompanyDepartmentService, CompanyService } from './services';
import {
  CreateCompanyDepartmentService,
  ICreateCompanyDepartmentServiceToken
} from './services/CompanyDepartmentService/CreateCompanyDepartment';
import {
  IUpdateCompanyDepartmentServiceToken,
  UpdateCompanyDepartmentService
} from './services/CompanyDepartmentService/UpdateCompanyDepartment';

@Module({
  imports: [
    JwtAuthModule,
    forwardRef(() => UserModule),
    ClientsModule.register([
      {
        name: 'NOTIFICATIONS_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST,
          port: Number.parseInt(process.env.REDIS_PORT),
          username: process.env.REDIS_USERNAME,
          password: process.env.REDIS_PASSWORD
        }
      }
    ])
  ],
  controllers: [CompanyDepartmentController, CompanyController],
  providers: [
    PrismaService,
    CompanyDepartmentService,
    CompanyService,
    CompanyDepartmentFormatter,
    CompanyDepartmentsFormatter,
    CompanyFormatter,
    {
      provide: 'ICompaniesRepository',
      useClass: CompaniesRepository
    },
    {
      provide: 'ICompanyDepartmentsRepository',
      useClass: CompanyDepartmentsRepository
    },
    {
      provide: ICreateCompanyDepartmentServiceToken,
      useClass: CreateCompanyDepartmentService
    },
    {
      provide: IUpdateCompanyDepartmentServiceToken,
      useClass: UpdateCompanyDepartmentService
    }
  ],
  exports: ['ICompaniesRepository', 'ICompanyDepartmentsRepository']
})
export class CompanyModule {}
