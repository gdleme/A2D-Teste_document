import type { Roles } from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Task } from 'src/modules/tasks/entities/Task';
import type { Project } from '../entities/Project';

export interface ListProjectFilters {
  per?: string;
  page?: string;
  projectIds?: string[];
}

export type IListProjectResponse = Partial<Project> & {
  scopes?: {
    tasks: Array<Partial<Task>>;
  }[];
  role?: Roles;
  company?: Partial<Company>;
};

export interface ListProjectByIdFilters {
  per: number;
  page: number;
  search?: string;
  title?: string;
  date?: Date;
  userA2Filters: {
    userId?: number;
    companyId?: number;
  } | null;
  userCustomerFilters: {
    id: number;
    companyId: number;
    role: Roles;
    departmentId?: number;
  } | null;
}
