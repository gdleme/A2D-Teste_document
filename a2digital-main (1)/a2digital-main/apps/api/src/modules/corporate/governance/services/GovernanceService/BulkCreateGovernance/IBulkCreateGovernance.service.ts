export const IBulkCreateGovernanceServiceToken = Symbol('IBulkCreateGovernanceService');

export interface IBulkCreateGovernanceService {
  execute(
    params: IBulkCreateGovernanceService.Params
  ): Promise<IBulkCreateGovernanceService.Result>;
}

export namespace IBulkCreateGovernanceService {
  export type Params = {
    userId: string;
    file: Express.Multer.File;
  };

  export type Result = {
    success: number;
    errors: undefined[];
  };
}
