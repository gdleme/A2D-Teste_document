import type { Governance } from 'database';

export const IFindGovernanceByIdServiceToken = Symbol('IFindGovernanceByIdService');

export interface IFindGovernanceByIdService {
  execute(params: IFindGovernanceByIdService.Params): Promise<IFindGovernanceByIdService.Result>;
}

export namespace IFindGovernanceByIdService {
  export type Params = {
    id: string;
  };

  export type Result = Governance;
}
