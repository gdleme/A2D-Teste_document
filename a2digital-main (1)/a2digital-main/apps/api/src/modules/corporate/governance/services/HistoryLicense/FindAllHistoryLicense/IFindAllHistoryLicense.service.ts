import type { ListHistoryLicense } from '../../../dtos/ListHistoryLicense.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';

export const IFindAllHistoryLicenseServiceToken = Symbol('FindAllHistoryLicenseService');

export interface IFindAllHistoryLicenseService {
  execute(
    params: IFindAllHistoryLicenseService.Params
  ): Promise<IFindAllHistoryLicenseService.Result>;
}

export namespace IFindAllHistoryLicenseService {
  export type Params = {
    governanceId: string;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  };

  export type Result = ListHistoryLicense[];
}
