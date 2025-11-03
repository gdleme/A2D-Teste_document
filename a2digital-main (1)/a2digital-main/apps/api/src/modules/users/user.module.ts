import { Module, forwardRef } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { XlsxModule } from 'src/shared/xlsx/xlsx.module';

import { CompaniesRepository } from '../companies/repositories/CompaniesRepository/implementations/Companies.repository';
import { CompanyDepartmentsRepository } from '../companies/repositories/CompanyDepartmentsRepository/implementations/CompanyDepartments.repository';
import { BulkCreateUserFormatter } from './helpers/bulkCreateUsersFormatter';
import { UserFormatter } from './helpers/user.formatter';
import { UserController } from './http/user.controller';
import { UserDepartmentsRepository } from './repositories/UserDepartmentsRepository/implementations/UserDepartments.repository';
import { UserProjectsRepository } from './repositories/UserProjectsRepository/implementations/UserProjects.repository';
import { UsersRepository } from './repositories/UsersRepository/implementations/Users.repository';
import { UserService } from './services/user.service';

import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { GovernanceModule } from '../corporate/governance/governance.module';
import { ProjectModule } from '../projects/project.module';
import { ReportsModule } from '../reports/reports.module';
import {
  IReportsRepositoryToken,
  ReportsRepository
} from '../reports/storage/repositories/ReportsRepository';
import { IUserGovernancesRepositoryToken } from './repositories/UserGovernancesRepository/IUserGovernancesRepository';
import { UserGovernancesRepository } from './repositories/UserGovernancesRepository/implementations/UserGovernancesRepository';
import { IUserServiceToken } from './services/user.interface';

@Module({
  imports: [
    XlsxModule,
    JwtAuthModule,
    forwardRef(() => ProjectModule),
    forwardRef(() => GovernanceModule),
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
  controllers: [UserController],
  providers: [
    PrismaService,
    {
      provide: IUserServiceToken,
      useClass: UserService
    },
    UserFormatter,
    BulkCreateUserFormatter,
    // Repositories
    {
      provide: 'IUsersRepository',
      useClass: UsersRepository
    },
    {
      provide: IReportsRepositoryToken,
      useClass: ReportsRepository
    },
    {
      provide: 'IUserDepartmentsRepository',
      useClass: UserDepartmentsRepository
    },
    {
      provide: 'IUserProjectsRepository',
      useClass: UserProjectsRepository
    },
    {
      provide: 'ICompaniesRepository',
      useClass: CompaniesRepository
    },
    {
      provide: 'ICompanyDepartmentsRepository',
      useClass: CompanyDepartmentsRepository
    },
    {
      provide: IUserGovernancesRepositoryToken,
      useClass: UserGovernancesRepository
    }
  ],
  exports: ['IUsersRepository', 'IUserDepartmentsRepository', 'IUserProjectsRepository']
})
export class UserModule {}
