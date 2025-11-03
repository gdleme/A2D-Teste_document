import type { ICreateStateDTO } from '../../dtos';
import type { State } from '../../entities/State.entity';

export interface IStatesRepository {
  create(data: ICreateStateDTO): Promise<State>;
  findById(id: number): Promise<State | null>;
}
