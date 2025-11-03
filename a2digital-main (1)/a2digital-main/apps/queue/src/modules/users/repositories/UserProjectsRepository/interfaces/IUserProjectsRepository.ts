import type { UserProjectRole } from 'database';

export const IUserProjectsRepositoryToken = Symbol('IUserProjectsRepository');

export interface IUserProjectsRepository {
  create(params: IUserProjectsRepository.CreateParams): Promise<void>;
}

export namespace IUserProjectsRepository {
  export type CreateParams = {
    userId: number;
    projectId: number;
    role: UserProjectRole;
  };

  export type Result = void;
}
