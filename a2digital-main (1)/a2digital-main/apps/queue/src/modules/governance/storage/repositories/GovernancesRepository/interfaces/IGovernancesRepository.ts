import type { Governance } from 'src/modules/governance/entities/Governance';

export const IGovernancesRepositoryToken = Symbol('IGovernancesRepository');

export interface IGovernancesRepository {
  findAllWithStateRegistration(): Promise<Governance[]>;
}
