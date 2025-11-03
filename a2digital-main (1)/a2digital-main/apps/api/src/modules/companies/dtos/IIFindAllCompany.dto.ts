import type { User } from 'database';

export interface IFindAllCompanyDTO {
  user?: Partial<User>;
  companyId?: string;
  companyIds?: string[];
  select?: Record<string, any>;
}
