import type { Squad, User } from 'database';

export const ISquadsServiceToken = Symbol('ISquadsService');

export interface ISquadsService {
  findAll(params: ISquadsService.FindAllParams): Promise<ISquadsService.Result[]>;
}

export namespace ISquadsService {
  export type FindAllParams = {
    per?: number;
    page?: number;
    user: Partial<User>;
    squadIds?: string[];
  };

  export type Result = Squad;
}
