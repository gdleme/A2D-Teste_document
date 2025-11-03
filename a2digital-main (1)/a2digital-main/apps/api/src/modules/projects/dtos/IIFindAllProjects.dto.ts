import type { User } from 'database';

export interface IFindAllProjectsDTO {
  per: number;
  page: number;
  companyId?: string;
  user?: Partial<User>;
  projectIds?: string[];
}
