export const IBulkCreateHistoryLicenseServiceToken = Symbol('IBulkCreateHistoryLicenseService');

export interface IBulkCreateHistoryLicenseService {
  execute(
    params: IBulkCreateHistoryLicenseService.Params
  ): Promise<IBulkCreateHistoryLicenseService.Result>;
}

export namespace IBulkCreateHistoryLicenseService {
  export type Params = {
    createdBy: number;
    governanceId: number;
    file: Express.Multer.File;
  };

  export type Result = {
    success: number;
    errors: object[];
  };
}
