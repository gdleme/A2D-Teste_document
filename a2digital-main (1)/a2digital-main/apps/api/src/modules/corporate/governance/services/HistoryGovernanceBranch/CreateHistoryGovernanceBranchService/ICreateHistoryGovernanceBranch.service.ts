export const ICreateHistoryGovernanceBranchServiceToken = Symbol(
  'ICreateHistoryGovernanceBranchService'
);

export interface ICreateHistoryGovernanceBranchService {
  execute(
    params: ICreateHistoryGovernanceBranchService.Params
  ): Promise<ICreateHistoryGovernanceBranchService.Result>;
}

export namespace ICreateHistoryGovernanceBranchService {
  export type Params = {
    cnpj: string;
    createdBy: number;
    governanceId: number;
    netOfficeClientId: number;
  };

  export type Result = void;
}
