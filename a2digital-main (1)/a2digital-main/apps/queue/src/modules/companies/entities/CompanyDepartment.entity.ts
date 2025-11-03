import type { Company } from './Company.entity';

export interface CompanyDepartment {
  id: number;
  idNav: string;
  title: string;
  description: string;
  companyId: number;
  company?: Company;
  createdAt: Date;
  updatedAt: Date;
}
