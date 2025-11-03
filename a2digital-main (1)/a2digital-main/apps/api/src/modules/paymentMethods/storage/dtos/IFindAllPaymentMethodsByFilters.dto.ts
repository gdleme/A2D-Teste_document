import type { User } from 'database';

export interface IFindAllPaymentMethodsByFiltersDTO {
  page: number;
  per: number;
  user?: Partial<User>;
  paymentMethodIds?: string[];
}
