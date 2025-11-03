import type { IListPriceTables } from '@/schemas/PriceTable';
import {
  type IFindServiceItemsWithPrices,
  getServiceItemsWithPrices,
  getServices
} from '@/services';
import { getPricesTable } from '@/services/priceService';
import { type IPriceTableParams, getPriceTables } from '@/services/priceTableService';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';

export type IUsePrices = {
  per?: number;
  page?: number;
  createdAt?: Date;
  expiredAt?: Date;
  enabled?: boolean;
  document?: string;
};

export const usePrices = (props?: IUsePrices) => {
  const { page = 1, per = 999, createdAt = '', expiredAt = '', document = '' } = props || {};
  const path = `?page=${page}&per=${per}&createdAt=${createdAt}&expiredAt=${expiredAt}&document=${document}`;

  const { data, isLoading, error } = useQuery({
    queryKey: ['prices'],
    enabled: props?.enabled,
    queryFn: () => getPricesTable(path)
  });

  return { prices: data || [], isLoading, error };
};

export const usePriceTables = (params?: IPriceTableParams, initialValues?: IListPriceTables) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['price_tables', { query: params }],
    initialData: initialValues,
    queryFn: () => getPriceTables(params)
  });

  return { priceTables: data || ({} as IListPriceTables), isLoading, error };
};

export const usePriceServices = (cityId: string) => {
  return useQuery({
    enabled: !!cityId,
    queryKey: ['price_services', { query: { cityId } }],
    queryFn: () => getServices(cityId),
    select: (data) => {
      if (!cityId) {
        return [{ value: '0', id: '0', label: 'Outros' }];
      }

      if (cityId && data.length === 0) {
        return [{ value: '1', id: '1', label: 'A consultar' }];
      }

      return [
        ...data.map((service) => ({ id: service.id, label: service.title, value: service.id })),
        { value: '0', id: '0', label: 'Outros' }
      ];
    }
  });
};

export const useGetServiceItemsWithPrices = (data: IFindServiceItemsWithPrices) => {
  return useQuery({
    enabled: !!data.id && !!data.cityId,
    queryKey: ['service_items_with_prices', { query: data }],
    queryFn: () => getServiceItemsWithPrices(data),
    select: (data) => {
      console.log(JSON.stringify(data, null, 2));
      return data;
    },
    onError: () => toast.error('Erro ao obter serviços')
  });
};
