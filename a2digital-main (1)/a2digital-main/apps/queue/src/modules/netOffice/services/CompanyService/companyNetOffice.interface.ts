import type { Job } from 'bullmq';
import type { Company } from 'src/modules/companies/entities/Company.entity';

export const ICompanyNetOfficeServiceToken = Symbol('ICompanyNetOfficeService');

export interface ICompanyNetOfficeService {
  findByExternalIdOrCreateIfNotExists(externalId: string): Promise<Company>;
  createCompany(params: ICompanyNetOfficeService.Params, job: Job): Promise<Company>;
  updateCompany(params: ICompanyNetOfficeService.Params, job: Job): Promise<Company>;
}

export namespace ICompanyNetOfficeService {
  export type Params = {
    id: number;
    taxid: string;
    type: string;
    address: Address;
    gedCode: string;
    squad: string;
    cutOffDay: number;
    netsuiteId: number;
    companyName: string;
    payingSource: number;
    headOfficeId: number;
  };

  export interface Address {
    city: string;
    state: string;
    number: string;
    address: string;
    district: string;
    complement: string;
    postalCode: string;
  }
}
