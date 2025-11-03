import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';

export class IShowUserDTO {
  id: string;
  name: string;
  email: string;
  type: string;
  role: string;
  company: { id: string; name: string; document: string; externalId: string };
  projects: { id: string; title: string; role: string }[];
  count: Record<string, unknown>;
  hasProjects?: boolean;
  hasGovernances?: boolean;
  createdAt: Date;
  updatedAt: Date;
}
