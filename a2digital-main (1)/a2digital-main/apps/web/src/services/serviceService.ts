import { api } from './api';

import type {
  CreateServiceInNetOffice,
  ICreateOtherServiceDTO,
  Service,
  ServiceWithItemsAndPrices
} from '@/schemas';

export async function getServicesByUser(id: string): Promise<Service[]> {
  const response = await api.get(`/services?userId=${id}`);

  return response.data;
}

export interface getServicesByUser {
  id: string;
  servicesId: string[];
}

export interface IFindServiceItemsWithPrices {
  id: string;
  cityId: string;
}

export interface ITotalValuesServicePrices {
  cityId: string;
  totalFees: number;
  totalCosts: number;
  total: number;
}

export async function updateServicesByUser(data: getServicesByUser): Promise<Service[]> {
  const response = await api.put(`/kits?userId=${data.id}`, data);

  return response.data;
}

export async function getServices(cityId: string): Promise<Service[]> {
  const response = await api.get('/kits/' + cityId);

  return response.data;
}

export async function getServiceItemsWithPrices(
  data: IFindServiceItemsWithPrices
): Promise<ServiceWithItemsAndPrices[]> {
  const response = await api.get(`/kits/${data.id}/items?cityId=${data.cityId}`);

  return response.data;
}

export async function createOrder(
  id: string,
  data: ITotalValuesServicePrices
): Promise<CreateServiceInNetOffice> {
  const response = await api.post(`/kits/${id}/items`, data);

  return response.data;
}

export async function createOtherOrder(
  data: ICreateOtherServiceDTO
): Promise<CreateServiceInNetOffice> {
  const response = await api.post('/kits/other/items', data);

  return response.data;
}
