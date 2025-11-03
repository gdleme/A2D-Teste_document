import type { User } from 'database';

export interface IFindAllSquadsByFiltersDTO {
  per?: number;
  page?: number;
  user: Partial<User>;
  squadIds?: string[];
}
