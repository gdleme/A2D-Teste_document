import type { IShowCompanyDTO } from './IShowCompany.dto';

export interface IShowCompanyDepartmentDTO {
  id: string;
  title: string;
  description?: string;
  company?: Partial<IShowCompanyDTO>;
  users?: { id: string; name: string }[];
  created_at: Date;
  updated_at: Date;
}
