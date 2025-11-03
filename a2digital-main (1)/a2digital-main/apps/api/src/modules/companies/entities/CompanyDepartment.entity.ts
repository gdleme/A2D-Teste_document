import type { User, UserDepartment } from 'database';

import type { Company } from './Company.entity';

export interface CompanyDepartment {
  id: number;
  idNav: string;
  title: string;
  description: string;
  companyId: number;
  company?: Company;
  userDepartments?: Partial<UserDepartment & { user: Partial<User> }>[];
  createdAt: Date;
  updatedAt: Date;
}
