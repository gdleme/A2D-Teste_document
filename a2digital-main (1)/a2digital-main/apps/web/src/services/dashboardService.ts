/* eslint-disable camelcase */

import type { A2Dashboard, CustomerDashboard } from '@/schemas/Dashboard';
import { api } from './api';

export const getA2Dashboard = async (): Promise<A2Dashboard> => {
  const response = await api.get('/dashboard/a2');

  return response.data;
};

export const getCustomerDashboard = async (params: any): Promise<CustomerDashboard> => {
  const response = await api.get('/dashboard/customer', { params });

  return response.data;
};

export async function downloadDocument(id: string) {
  return api.get(`/documents/${id}/download`).then((res) => res.data);
}
