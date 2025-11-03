import type { Roles, UserTypes } from 'database';

export interface IUpdateUserDTO {
  type?: UserTypes;
  name?: string;
  email?: string;
  role?: Roles;
  companyId?: string;
  departmentIds?: string[];
  magicHash?: string | null;
  magicExpiration?: Date | string | null;
}

export interface IUpdateUserRepositoryDTO {
  type?: UserTypes;
  name?: string;
  email?: string;
  role?: Roles;
  magicHash?: string | null;
  magicExpiration?: Date | string | null;
}
