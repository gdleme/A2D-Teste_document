/* eslint-disable @typescript-eslint/no-namespace */
export const ICreateLicenseServiceToken = Symbol('ICreateLicenseService');

export interface ICreateLicenseService {
  execute(createLicenseDTO: ICreateLicenseService.Params): Promise<void>;
}

export namespace ICreateLicenseService {
  export type Params = {
    title: string;
    phase: string;
    daysBeforeNotification: number[];
    institution: { id?: string; title?: string };
  };
}
