/* eslint-disable @typescript-eslint/no-namespace */

export const IUpdateLicenseServiceToken = Symbol('IUpdateLicenseService');

export interface IUpdateLicenseService {
  execute(updateLicenseDTO: IUpdateLicenseService.Params): Promise<void>;
}

export namespace IUpdateLicenseService {
  export type Params = {
    id: string;
    title?: string;
    phase?: string;
    daysBeforeNotification?: number[];
    institution?: { id?: string; title?: string };
  };
}
