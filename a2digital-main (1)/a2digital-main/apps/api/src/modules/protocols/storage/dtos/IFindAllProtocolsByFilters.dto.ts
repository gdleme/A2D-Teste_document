import type { User } from 'database';

export interface IFindAllProtocolsByFiltersDTO {
  page: number;
  per: number;
  user?: Partial<User>;
  protocolIds?: string[];
}
