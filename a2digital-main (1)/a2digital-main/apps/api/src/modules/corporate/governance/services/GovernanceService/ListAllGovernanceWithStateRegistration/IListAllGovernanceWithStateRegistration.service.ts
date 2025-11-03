import type { StateRegistrationStatus } from 'database';

import type { ListAllGovernanceWithHistoryStateRegistration } from '../../../dtos/ListFilters.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';

export const IListAllGovernanceWithStateRegistrationServiceToken = Symbol(
  'IListAllGovernanceWithStateRegistrationService'
);

export interface IListAllGovernanceWithStateRegistrationService {
  execute(
    params: IListAllGovernanceWithStateRegistrationService.Params
  ): Promise<IListAllGovernanceWithStateRegistrationService.Result>;
}

export namespace IListAllGovernanceWithStateRegistrationService {
  export type Params = {
    search?: string;
    sortBy?: string;
    companyId?: string;
    sortOrder?: ESortTypes;
    status?: StateRegistrationStatus;
  };

  export type Result = ListAllGovernanceWithHistoryStateRegistration[];
}
