import type { Roles, UserTypes } from 'database';

export interface UserRequestDTO {
  idNav: string;
  email: string;
  type: UserTypes;
  role: Roles;
}
