import type { PaymentMethod } from 'database';

export const IPaymentMethodsRepositoryToken = Symbol('IPaymentMethodsRepository');

export interface IPaymentMethodsRepository {
  findByTitle(title: string): Promise<PaymentMethod>;
}
