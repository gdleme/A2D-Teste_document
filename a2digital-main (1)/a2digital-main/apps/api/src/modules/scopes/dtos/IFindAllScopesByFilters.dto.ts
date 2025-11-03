import type { User } from 'database';

export interface IFindAllScopesByFiltersDTO {
  page?: number;
  per?: number;
  user?: Partial<User>;
  scopeIds?: string[];
}
