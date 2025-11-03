/* eslint-disable @typescript-eslint/no-namespace */

export const IBulkCreateLicenseServiceToken = Symbol('IBulkCreateLicenseService');

export interface IBulkCreateLicenseService {
  execute(params: IBulkCreateLicenseService.Params): Promise<IBulkCreateLicenseService.Response>;
}

export namespace IBulkCreateLicenseService {
  export type Params = Express.Multer.File;

  export type Response = {
    success: number;
    errors: undefined[];
  };
}
