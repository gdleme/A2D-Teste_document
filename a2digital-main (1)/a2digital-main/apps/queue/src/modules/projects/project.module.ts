import { Module, forwardRef } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CompanyModule } from '../companies/company.module';
import { UserModule } from '../users/user.module';
import { IProjectCommercialsRepositoryToken } from './repositories/IProjectCommercialsRepository';
import { ProjectCommercialsRepositoryRepository } from './repositories/implementations/ProjectCommercialsRepository';
import { ProjectRepository } from './repositories/implementations/ProjectRepository';

@Module({
  imports: [forwardRef(() => CompanyModule), forwardRef(() => UserModule)],
  providers: [
    PrismaService,
    {
      provide: 'IProjectRepository',
      useClass: ProjectRepository
    },
    {
      provide: IProjectCommercialsRepositoryToken,
      useClass: ProjectCommercialsRepositoryRepository
    }
  ],
  exports: ['IProjectRepository', IProjectCommercialsRepositoryToken]
})
export class ProjectModule {}
