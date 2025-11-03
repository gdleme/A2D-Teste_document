import type { Roles, UserTypes } from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import type { UserDepartment } from './UserDepartment.entity';

export interface User {
  id: number;
  idNav: string;
  type: UserTypes;
  name: string;
  email: string;
  companyId: number;
  company?: Partial<Company>;
  userDepartments?: Partial<UserDepartment>[] | { companyDepartment: Partial<CompanyDepartment> }[];
  role: Roles;
  magicHash: string;
  magicExpiration: Date;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}
