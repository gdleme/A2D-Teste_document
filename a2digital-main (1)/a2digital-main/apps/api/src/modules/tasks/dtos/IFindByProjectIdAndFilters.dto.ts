import type { User } from 'database';

export interface IFindByProjectIdAndFiltersDTO {
  endAt?: Date;
  startAt?: Date;
  companyId?: string;
  projectId?: number;
  serviceUF?: string;
  user?: Partial<User>;
  projectIds?: string[];
}
