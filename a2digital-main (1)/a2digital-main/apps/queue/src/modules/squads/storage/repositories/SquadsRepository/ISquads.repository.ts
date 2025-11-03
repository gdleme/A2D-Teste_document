import type { Squad } from 'database';
import type { ICreateSquadDTO } from '../../dtos/ICreateSquad.dto';

export const ISquadsRepositoryToken = Symbol('ISquadsRepository');

export interface ISquadsRepository {
  findByNameAndLeader(params: ICreateSquadDTO): Promise<Squad>;
}
