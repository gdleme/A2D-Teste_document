import type {
  ICreateCompanyDepartmentDTO,
  IListCompanyDepartmentDTO,
  IUpdateCompanyDepartmentDTO
} from '../../dtos';
import type { CompanyDepartment } from '../../entities/CompanyDepartment.entity';
import type { CompanyDepartmentProject } from '../../entities/CompanyDepartmentProject.entity';

export interface ICompanyDepartmentsRepository {
  create(data: ICreateCompanyDepartmentDTO): Promise<CompanyDepartment>;
  findByIdNav(idNav: string): Promise<CompanyDepartment | null>;
  findManyByIds(companyDepartmentIdNavs: string[]): Promise<CompanyDepartment[] | []>;
  update(data: IUpdateCompanyDepartmentDTO): Promise<CompanyDepartment | null>;
  findAllCompanyDepartments(data: IListCompanyDepartmentDTO): Promise<CompanyDepartment[]>;
  findByUserId(userId: number): Promise<CompanyDepartment | null>;
  delete(id: string): Promise<void>;
  findOrCreateByTitle(companyId: number, title: string): Promise<CompanyDepartment>;
  associateDepartmentWithProject(
    projectId: number,
    companyDepartmentId: number
  ): Promise<CompanyDepartmentProject>;
}
