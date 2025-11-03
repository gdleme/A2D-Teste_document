import type { StateRegistrationStatus } from 'database';

import type { ESortTypes } from '../enums/SortTypes.enum';

export interface IListAllGovernanceWithHistoryStateRegistrationDTO {
  search?: string;
  companyId?: number;
  sortBy?: string;
  sortOrder?: ESortTypes;
  status?: StateRegistrationStatus;
}
