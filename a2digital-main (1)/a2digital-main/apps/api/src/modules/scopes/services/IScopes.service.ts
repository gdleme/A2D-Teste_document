import type { User } from 'database';
import type { Scope } from '../entities/Scope';

export const IScopesServiceToken = Symbol('IScopesService');

export interface IScopesService {
  findAll(params: IScopesService.FindAllParams): Promise<IScopesService.Result[]>;
}

export namespace IScopesService {
  export type FindAllParams = {
    per?: number;
    page?: number;
    user: Partial<User>;
    scopeIds?: string[];
  };

  export type Result = Scope;
}
