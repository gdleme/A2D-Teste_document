import type { Roles, UserTypes } from 'database';

export interface ICreateUserDTO {
  name: string;
  email: string;
  type?: UserTypes;
  role: Roles;
  companyId?: string;
  departmentIds?: string[];
}

export interface ICreateUserRepositoryDTO {
  name: string;
  email: string;
  type: UserTypes;
  role: Roles;
  companyId: number;
}
