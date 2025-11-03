import type { CompanyDepartmentProject } from '../../entities/CompanyDepartmentProject.entity';

export interface ICompanyDepartmentProjectsRepository {
  findByCompanyDepartmentId(companyDepartmentId: number): Promise<CompanyDepartmentProject[]>;
}
