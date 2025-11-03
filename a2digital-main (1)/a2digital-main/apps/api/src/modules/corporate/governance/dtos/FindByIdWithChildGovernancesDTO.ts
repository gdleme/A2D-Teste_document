import type { ESortTypes } from '../enums/SortTypes.enum';

export interface FindByIdWithChildGovernancesDTO {
  search?: string;
  governanceId: string;
  createdAt: ESortTypes;
}
