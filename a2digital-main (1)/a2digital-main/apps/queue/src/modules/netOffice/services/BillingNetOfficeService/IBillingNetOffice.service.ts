import type { Job } from 'bullmq';
import type { Billing } from 'database';

export const IBillingNetOfficeServiceToken = Symbol('IBillingNetOfficeService');

export interface IBillingNetOfficeService {
  create(
    params: IBillingNetOfficeService.CreateParams,
    job: Job
  ): Promise<IBillingNetOfficeService.Result[]>;

  update(params: IBillingNetOfficeService.UpdateParams, job: Job): Promise<void>;
}

export namespace IBillingNetOfficeService {
  interface ServicesBilling {
    orderId: number;
    serviceId: number;
    billedAmount: string;
    discountAmount: string;
    serviceDetails: ServiceDetails;
  }

  interface ServiceDetails {
    totalValue: string;
    totalBilled: string;
    totalDiscount: string;
    totalIncrease: string;
    currentBalance: string;
    pendingBilling: string;
  }

  interface FinancialData {
    id: number;
    relationId: number;
    status: string;
    value: string;
    billed: string;
    increase: string;
    discount: string;
    canceled: string;
    balance: string;
  }

  export type Params = {
    netsuiteOrderId: number;
    netsuiteOrderDate: string;
    netsuiteOrderStatus: string;
    cycleCustomer: boolean;
    payingSourceForeigner: boolean;
    netsuiteInvoice: any;
    netsuiteInvoiceStatusId: any;
    netsuiteInvoiceStatus: any;
    netsuiteInvoiceDate: any;
    typeBilling: string;
    totalBilledAmount: string;
    totalDiscountAmount: string;
    servicesBilling: ServicesBilling[];
    financialData: FinancialData;
  };

  export type CreateParams = Params;
  export type UpdateParams = Params;
  export type Result = Billing;
}
