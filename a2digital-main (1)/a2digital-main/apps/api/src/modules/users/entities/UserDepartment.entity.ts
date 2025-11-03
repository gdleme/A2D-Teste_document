import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import type { User } from './User.entity';

export interface UserDepartment {
  id: number;
  idNav: string;
  userId: number;
  user?: User;
  companyDepartmentId: number;
  companyDepartment?: CompanyDepartment;
  createdAt: Date;
  updatedAt: Date;
}
