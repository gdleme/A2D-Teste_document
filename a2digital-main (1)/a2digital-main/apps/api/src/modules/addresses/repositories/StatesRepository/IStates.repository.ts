import type { ICreateStateDTO } from '../../dtos';
import type { State } from '../../entities/State.entity';

export interface IStatesRepository {
  create(data: ICreateStateDTO): Promise<State>;
  list(): Promise<State[]>;
  findByName(name: string): Promise<State | null>;
  findByIdNav(stateId: string): Promise<State>;
  findByCountryId(countryId: number): Promise<State[]>;
  findOrCreateByNameAndCountry(name: string, countryId: number): Promise<State>;
}
