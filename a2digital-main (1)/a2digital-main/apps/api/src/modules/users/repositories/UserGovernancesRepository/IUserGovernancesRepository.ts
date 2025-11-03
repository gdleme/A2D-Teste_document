import type { ICreateUserGovernanceDTO } from '../../dto/ICreateUserGovernance.dto';

export const IUserGovernancesRepositoryToken = Symbol('IUserGovernancesRepository');

export interface IUserGovernancesRepository {
  createMany(createUserGovernanceDTO: ICreateUserGovernanceDTO[]): Promise<void>;
}
