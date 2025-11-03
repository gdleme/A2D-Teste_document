import type { Job } from 'bullmq';

export const IServiceLoteNetOfficeServiceToken = Symbol('IServiceLoteNetOfficeService');

export interface IServiceLoteNetOfficeService {
  execute(
    params: IServiceLoteNetOfficeService.Params
  ): Promise<IServiceLoteNetOfficeService.Result>;
}

export namespace IServiceLoteNetOfficeService {
  export type Params = Job<{ data: Project }>;

  export type Project = {
    id: number;
    code: string;
    name: string;
    netsuiteId: number;
    customer: Customer;
    commercialData: CommercialData;
  };

  export type CreateScopesParams = {
    projectId: number;
    items: Deliberation[];
  };

  export interface Customer {
    id: number;
    companyName: string;
    taxid: string;
    type: string;
    address: Address;
    gedCode: string;
    squad: string;
    cutOffDay: number;
    payingSource: number;
    headOfficeId: number;
    netsuiteId: number;
  }

  export interface Address {
    city: string;
    state: string;
    number: string;
    address: string;
    district: string;
    complement: string;
    postalCode: string;
  }

  export interface CommercialData {
    id: number;
    title: string;
    createDate: string;
    paymentMethod: string;
    externalId: number;
    externalSource: string;
    name: any;
    email: any;
    financialData: FinancialData;
  }

  export interface FinancialData {
    id: number;
    title: string;
    status: string;
    value: string;
    billed: string;
    increase: string;
    squad: string;
    squadLeader: string;
    discount: string;
    canceled: string;
    balance: string;
    payerTaxId: any;
    payerCompanyName: any;
    deliberations: Deliberation[];
  }

  export interface Deliberation {
    id: number;
    description: string;
    services: Service[];
  }

  export interface Service {
    id: number;
    title: string;
    category: string;
    operationalStatus: string;
    squad: string;
    squadLeader: string;
    desiredDate: any;
    code: number;
    description: string;
    state: string;
    city: string;
    financialStatus: string;
    isBillingAllowed: string;
    value: string;
    billed: string;
    pendingBilling: string;
    increase: string;
    discount: string;
    balance: string;
    fees: string;
    invoices: any;
  }

  export type Result = void;
}
