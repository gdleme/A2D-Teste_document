import type { Protocol, User } from 'database';

export const IProtocolsServiceToken = Symbol('IProtocolsService');

export interface IProtocolsService {
  findAll(params: IProtocolsService.Params): Promise<IProtocolsService.Result[]>;
}

export namespace IProtocolsService {
  export type Params = {
    page: number;
    per: number;
    user: Partial<User>;
    protocolIds?: string[];
  };

  export type Result = Protocol;
}
