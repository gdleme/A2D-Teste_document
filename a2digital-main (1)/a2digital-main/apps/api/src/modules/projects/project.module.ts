import { Module, forwardRef } from '@nestjs/common';

import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { NetOfficeAPI } from 'src/shared/providers';
import { CompanyModule } from '../companies/company.module';
import { UserModule } from '../users/user.module';
import { ProjectController } from './http/project.controller';
import { ProjectNetOfficeJob } from './jobs/projectNetOffice.job';

import { ClientsModule, Transport } from '@nestjs/microservices';

import { ReportsModule } from '../reports/reports.module';
import { IReportsRepositoryToken } from '../reports/storage/repositories/ReportsRepository/IReports.repository';
import { ReportsRepository } from '../reports/storage/repositories/ReportsRepository/Reports.repository';
import { TaskModule } from '../tasks/task.module';
import { ProjectRepository } from './repositories/implementations/ProjectRepository';
import { IProjectServiceToken } from './services/project.interface';
import { ProjectService } from './services/project.service';

@Module({
  imports: [
    JwtAuthModule,
    forwardRef(() => CompanyModule),
    forwardRef(() => UserModule),
    TaskModule,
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
  controllers: [ProjectController],
  providers: [
    PrismaService,
    {
      provide: IProjectServiceToken,
      useClass: ProjectService
    },
    ProjectNetOfficeJob,
    {
      provide: 'IApiProvider',
      useClass: NetOfficeAPI
    },
    // Repositories
    {
      provide: 'IProjectRepository',
      useClass: ProjectRepository
    },
    {
      provide: IReportsRepositoryToken,
      useClass: ReportsRepository
    }
  ],
  exports: ['IProjectRepository', ProjectNetOfficeJob, IProjectServiceToken]
})
export class ProjectModule {}
