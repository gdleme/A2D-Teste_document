import type { HistoryMunicipalRegistration } from 'database';

import type { ICreateHistoryMunicipalRegistrationDTO } from '../../../dtos/CreateHistoryMunicipalRegistration.dto';
import type { IListByGovernanceIdHistoryMunicipalRegistrationDTO } from '../../../dtos/ListByGovernanceIdHistoryMunicipalRegistration.dto';
import type { IListHistoryMunicipalRegistrationResponse } from '../../../dtos/ListHistoryMunicipalRegistrationResponse';

export const IHistoryMunicipalRegistrationsRepositoryToken = Symbol(
  'IHistoryMunicipalRegistrationsRepository'
);

export interface IHistoryMunicipalRegistrationsRepository {
  listByGovernanceId(
    filters: IListByGovernanceIdHistoryMunicipalRegistrationDTO
  ): Promise<IListHistoryMunicipalRegistrationResponse[]>;

  create(
    createHistoryMunicipalRegistrationDTO: ICreateHistoryMunicipalRegistrationDTO
  ): Promise<HistoryMunicipalRegistration>;
}
