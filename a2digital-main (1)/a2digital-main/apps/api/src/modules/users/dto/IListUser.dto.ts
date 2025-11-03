import type { UserTypes } from 'database';

export interface IListUserDTO {
  per: string;
  page: string;
  name?: string;
  include?: string;
  companyId?: number;
  userType: UserTypes;
}
