import type { PaymentMethod, User } from 'database';

export const IPaymentMethodsServiceToken = Symbol('IPaymentMethodsService');

export interface IPaymentMethodsService {
  findAll(params: IPaymentMethodsService.Params): Promise<IPaymentMethodsService.Result[]>;
}

export namespace IPaymentMethodsService {
  export type Params = {
    page: number;
    per: number;
    user: Partial<User>;
    paymentMethodIds?: string[];
  };

  export type Result = PaymentMethod;
}
