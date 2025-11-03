export const IBulkCreateHistoryGovernanceBranchServiceToken = Symbol(
  'IBulkCreateHistoryGovernanceBranchService'
);

export interface IBulkCreateHistoryGovernanceBranchService {
  execute(
    params: IBulkCreateHistoryGovernanceBranchService.Params
  ): Promise<IBulkCreateHistoryGovernanceBranchService.Result>;
}

export namespace IBulkCreateHistoryGovernanceBranchService {
  export type Params = {
    ownerId: number;
    createdBy: number;
    governanceId: number;
    file: Express.Multer.File;
  };

  export type Result = {
    success: number;
    errors: object[];
  };
}
