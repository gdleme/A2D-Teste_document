import type { CompanyDepartmentProject } from 'src/modules/companies/entities/CompanyDepartmentProject.entity';
import type { ICompanyDepartmentProjectsRepository } from '../ICompanyDepartmentProjects.repository';

export class FakeCompanyDepartmentProjectsRepository
  implements ICompanyDepartmentProjectsRepository
{
  private companyDepartmentProjects: CompanyDepartmentProject[] = [];

  public async findByCompanyDepartmentId(
    companyDepartmentId: number
  ): Promise<CompanyDepartmentProject[]> {
    return this.companyDepartmentProjects.filter(
      (item) => item.companyDepartmentId === companyDepartmentId
    );
  }
}
