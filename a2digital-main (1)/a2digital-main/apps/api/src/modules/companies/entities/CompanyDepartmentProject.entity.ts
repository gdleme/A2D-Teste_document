import type { Project } from 'src/modules/projects/entities/Project';
import type { CompanyDepartment } from './CompanyDepartment.entity';

export interface CompanyDepartmentProject {
  id: number;
  idNav: string;
  projectId: number;
  project?: Project;
  companyDepartmentId: number;
  companyDepartment?: CompanyDepartment;
  createdAt: Date;
  updatedAt: Date;
}
