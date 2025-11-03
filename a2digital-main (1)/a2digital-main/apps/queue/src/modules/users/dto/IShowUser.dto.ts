// import { Company } from 'database';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';

export class IShowUserDTO {
  id: string;
  name: string;
  email: string;
  type: string;
  role: string;
  company: { id: string; name: string };
  departments: Partial<CompanyDepartment>[];
  createdAt: Date;
  updatedAt: Date;
}
