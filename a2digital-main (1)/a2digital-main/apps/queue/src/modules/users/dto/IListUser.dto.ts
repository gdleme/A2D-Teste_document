import type { UserTypes } from 'database';

export interface IListUserDTO {
  page: string;
  per: string;
  name: string;
  userId: string;
  userType: UserTypes;
  orderBy: string;
}
