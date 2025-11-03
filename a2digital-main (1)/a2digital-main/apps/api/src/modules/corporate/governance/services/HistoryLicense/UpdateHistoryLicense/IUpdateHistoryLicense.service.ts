export const IUpdateHistoryLicenseServiceToken = Symbol('IUpdateHistoryLicenseService');

export interface IUpdateHistoryLicenseService {
  execute(
    params: IUpdateHistoryLicenseService.Params
  ): Promise<IUpdateHistoryLicenseService.Result>;
}

export namespace IUpdateHistoryLicenseService {
  export type Params = {
    id: string;
    userId: string;
    expiredAt: Date;
    operatedAt: Date;
    licenseId: string;
    governanceId: string;
    documents: Express.Multer.File[];
  };

  export type Result = void;
}
