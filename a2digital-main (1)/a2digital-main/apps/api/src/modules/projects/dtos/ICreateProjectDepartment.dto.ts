import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import type { Project } from '../entities/Project';

export interface ICreateProjectDepartmentDTO {
  projectId: string;
  departmentIds: string[];
}

export interface ICreateProjectDepartmentFormatterDTO {
  project: { departments: CompanyDepartment[] } & Project;
  failedAssociates: { message: string }[];
}
