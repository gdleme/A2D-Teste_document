export const IUpdateHistoryGovernanceBranchServiceToken = Symbol(
  'IUpdateHistoryGovernanceBranchService'
);

export interface IUpdateHistoryGovernanceBranchService {
  execute(
    params: IUpdateHistoryGovernanceBranchService.Params
  ): Promise<IUpdateHistoryGovernanceBranchService.Result>;
}

export namespace IUpdateHistoryGovernanceBranchService {
  export type Params = {
    nire: string;
    address: string;
    cityId: string;
    zipCode: string;
    editedBy: number;
    operatedAt: Date;
    complement: string;
    governanceId: string;
  };

  export type Result = void;
}
