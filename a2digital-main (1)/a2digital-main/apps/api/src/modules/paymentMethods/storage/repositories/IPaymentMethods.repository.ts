import type { PaymentMethod } from 'database';
import type { IFindAllPaymentMethodsByFiltersDTO } from '../dtos/IFindAllPaymentMethodsByFilters.dto';

export const IPaymentMethodsRepositoryToken = Symbol('IPaymentMethodsRepository');

export interface IPaymentMethodsRepository {
  findAllByFilters(params: IFindAllPaymentMethodsByFiltersDTO): Promise<PaymentMethod[]>;
}
