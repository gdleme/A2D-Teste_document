import type { HistoryMunicipalRegistration } from 'database';

export const ICreateHistoryMunicipalRegistrationServiceToken = Symbol(
  'ICreateHistoryMunicipalRegistrationService'
);

export interface ICreateHistoryMunicipalRegistrationService {
  execute(
    params: ICreateHistoryMunicipalRegistrationService.Params
  ): Promise<ICreateHistoryMunicipalRegistrationService.Result>;
}

export namespace ICreateHistoryMunicipalRegistrationService {
  export type Params = {
    status: string;
    contact: string;
    createdAt?: Date;
    updatedAt?: Date;
    createdBy: number;
    counterData: string;
    governanceId: string;
    municipalRegistration: string;
    document: Express.Multer.File;
  };

  export type Result = Promise<HistoryMunicipalRegistration>;
}
