import { Module } from '@nestjs/common';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { ProjectModule } from '../projects/project.module';
import { UserModule } from '../users/user.module';
import { ReportsController } from './http/reports.controller';
import { IReportsServiceToken, ReportsService } from './services';
import {
  IReportProjectsRepositoryToken,
  ReportProjectsRepository
} from './storage/repositories/ReportProjectsRepository';
import { IReportsRepositoryToken } from './storage/repositories/ReportsRepository/IReports.repository';
import { ReportsRepository } from './storage/repositories/ReportsRepository/Reports.repository';

@Module({
  imports: [JwtAuthModule, UserModule, ProjectModule],
  controllers: [ReportsController],
  providers: [
    PrismaService,
    {
      provide: IReportsRepositoryToken,
      useClass: ReportsRepository
    },
    {
      provide: IReportProjectsRepositoryToken,
      useClass: ReportProjectsRepository
    },
    {
      provide: IReportsServiceToken,
      useClass: ReportsService
    }
  ],
  exports: [IReportsRepositoryToken]
})
export class ReportsModule {}
