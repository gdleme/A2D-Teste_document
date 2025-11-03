import type { User } from 'database';

export interface IFindAllTasksByFiltersDTO {
  per?: number;
  page?: number;
  user?: Partial<User>;
  taskIds?: string[];
}
