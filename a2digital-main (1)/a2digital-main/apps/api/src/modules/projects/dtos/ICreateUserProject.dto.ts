import type { UserProjectRole } from 'database';

export interface ICreateUserProjectRequestDTO {
  projectId: string;
  userIds: string[];
}

export interface ICreateUserProjectDTO {
  userId: number;
  projectId: number;
  role: UserProjectRole;
}
