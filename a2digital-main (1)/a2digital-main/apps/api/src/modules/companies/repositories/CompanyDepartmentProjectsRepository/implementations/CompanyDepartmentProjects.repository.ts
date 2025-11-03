import { Injectable } from '@nestjs/common';
import type { CompanyDepartmentProject } from 'src/modules/companies/entities/CompanyDepartmentProject.entity';
import type { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICompanyDepartmentProjectsRepository } from '../ICompanyDepartmentProjects.repository';

@Injectable()
export class CompanyDepartmentProjectsRepository implements ICompanyDepartmentProjectsRepository {
  constructor(private repository: PrismaService) {}

  public findByCompanyDepartmentId(
    companyDepartmentId: number
  ): Promise<CompanyDepartmentProject[]> {
    return this.repository.companyDepartmentProject.findMany({
      where: {
        companyDepartmentId
      }
    });
  }
}
