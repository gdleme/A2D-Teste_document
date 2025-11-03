import type { HistoryGovernanceLicense } from 'database';

export const IFindAllByCompanyIdHistoryLicenseServiceToken = Symbol(
  'IFindAllByCompanyIdHistoryLicenseService'
);

export interface IFindAllByCompanyIdHistoryLicenseService {
  execute(
    params: IFindAllByCompanyIdHistoryLicenseService.Params
  ): Promise<IFindAllByCompanyIdHistoryLicenseService.Result>;
}

export namespace IFindAllByCompanyIdHistoryLicenseService {
  export type Params = {
    userId: string;
    search: string;
  };

  export type Result = HistoryGovernanceLicense[];
}
