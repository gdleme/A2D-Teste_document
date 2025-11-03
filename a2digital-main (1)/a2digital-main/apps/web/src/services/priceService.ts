import type { IListPrices, Price } from '@/schemas/Price';
import { api } from './api';

export const getPricesTable = async (params: string): Promise<Price[]> => {
  const response = await api.get<IListPrices>('/price-table' + params);

  return response.data?.data;
};
