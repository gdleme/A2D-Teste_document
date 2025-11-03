import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CompanyModule } from '../companies/company.module';
import { ProjectModule } from '../projects/project.module';
import { UserDepartmentsRepository } from '../users/repositories/UserDepartmentsRepository/implementations/UserDepartments.repository';
import { UserModule } from '../users/user.module';
import { ReportsAccessFormatter } from './helpers/reports-access.formatter';
import { CompanyReportsAccessController } from './http/CompanyReportsAccessController/company-reports-access.controller';
import { ProjectReportsAccessController } from './http/ProjectReportsAccessController/project-reports-access.controller';
import { ReportsAccessController } from './http/ReportsAccessController/reports-access.controller';
import { UserReportsAccessController } from './http/UserReportsAccessController/user-reports-access.controller';
import { LogsRepository } from './repositories/LogsRepository/implementations/Logs.repository';
import { CompanyReportsAccessService } from './services/CompanyReportsAccessService/company-reports-access.service';
import { ProjectReportsAccessService } from './services/ProjectReportsAccessService/project-reports-access.service';
import { ReportsAccessService } from './services/ReportsAccessService/reports-access.service';
import { UserReportsAccessService } from './services/UserReportsAccessService/user-reports-access.service';

@Module({
  imports: [UserModule, CompanyModule, ProjectModule],
  controllers: [
    ReportsAccessController,
    CompanyReportsAccessController,
    ProjectReportsAccessController,
    UserReportsAccessController
  ],
  providers: [
    PrismaService,
    ReportsAccessService,
    CompanyReportsAccessService,
    ProjectReportsAccessService,
    UserReportsAccessService,
    ReportsAccessFormatter,
    {
      provide: 'ILogsRepository',
      useClass: LogsRepository
    },
    {
      provide: 'IUserDepartmentsRepository',
      useClass: UserDepartmentsRepository
    }
  ],
  exports: []
})
export class ReportsAccessModule {}
