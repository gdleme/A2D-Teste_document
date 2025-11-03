/* eslint-disable @typescript-eslint/no-namespace */

export const ICreateHistoryLicenseServiceToken = Symbol('ICreateHistoryLicenseService');

export interface ICreateHistoryLicenseService {
  execute(
    licenseId: ICreateHistoryLicenseService.Params
  ): Promise<ICreateHistoryLicenseService.Result>;
}

export namespace ICreateHistoryLicenseService {
  export type Params = {
    userId: string;
    expiredAt: Date;
    status: string;
    licenseId: string;
    operatedAt: Date;
    governanceId: string;
    documents: Express.Multer.File[];
  };

  export type Result = void;
}
