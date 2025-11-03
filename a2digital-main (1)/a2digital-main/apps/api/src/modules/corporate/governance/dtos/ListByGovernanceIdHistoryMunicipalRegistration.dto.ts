import type { ESortTypes } from '../enums/SortTypes.enum';

export interface IListByGovernanceIdHistoryMunicipalRegistrationDTO {
  sortBy: string;
  search?: string;
  orderBy?: ESortTypes;
  governanceId: number;
}
