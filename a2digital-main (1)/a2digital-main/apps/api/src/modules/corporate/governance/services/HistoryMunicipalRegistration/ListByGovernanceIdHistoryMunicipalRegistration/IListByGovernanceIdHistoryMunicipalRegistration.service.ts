import type { IListHistoryMunicipalRegistrationResponse } from '../../../dtos/ListHistoryMunicipalRegistrationResponse';
import type { ESortTypes } from '../../../enums/SortTypes.enum';

export const IListByGovernanceIdHistoryMunicipalRegistrationServiceToken = Symbol(
  'IListByGovernanceIdHistoryMunicipalRegistrationService'
);

export interface IListByGovernanceIdHistoryMunicipalRegistrationService {
  execute(
    params: IListByGovernanceIdHistoryMunicipalRegistrationService.Params
  ): Promise<IListByGovernanceIdHistoryMunicipalRegistrationService.Result>;
}

export namespace IListByGovernanceIdHistoryMunicipalRegistrationService {
  export type Params = {
    search?: string;
    sortBy?: string;
    orderBy: ESortTypes;
    governanceId: string;
  };

  export type Result = IListHistoryMunicipalRegistrationResponse[];
}
