import type { Log, Project, Roles, UserProject, UserTypes } from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import type { UserDepartment } from './UserDepartment.entity';

export interface Count {
  logs: number;
}

export interface User {
  id: number;
  idNav: string;
  type: UserTypes;
  name: string;
  email: string;
  companyId: number;
  company?: Partial<Company>;
  userProjects?: Array<Partial<UserProject> & { project: Partial<Project> }>;
  userDepartments?: Partial<UserDepartment>[] | { companyDepartment: Partial<CompanyDepartment> }[];
  role: Roles;
  logs?: Log[];
  magicHash: string;
  magicExpiration: Date;
  _count?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}
