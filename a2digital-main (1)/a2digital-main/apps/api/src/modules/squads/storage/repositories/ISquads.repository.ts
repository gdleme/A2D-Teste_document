import type { Squad } from 'database';
import type { IFindAllSquadsByFiltersDTO } from '../dtos/IFindAllSquadsByFilters.dto';

export const ISquadsRepositoryToken = Symbol('ISquadsRepository');

export interface ISquadsRepository {
  findAllByFilters(params: IFindAllSquadsByFiltersDTO): Promise<Squad[]>;
}
