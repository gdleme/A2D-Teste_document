import { api } from './api';

import type { Department } from '@/schemas';

export type IUpdateDepartment = {
  id: string;
  title: string;
  description?: string;
  userIds?: string[];
};
export const updateDepartment = async (data: IUpdateDepartment): Promise<Department> => {
  const response = await api.put(`/companies/departments/${data.id}`, data);

  return response.data;
};

type IParamsDepartments = { companyId?: string; title?: string };
export const getDepartments = async (data: IParamsDepartments): Promise<Department[]> => {
  const response = await api.get(
    `/companies/departments?title=${data.title ?? ''}&companyId=${data.companyId}`
  );

  return response.data;
};

export const getDepartment = async (id: string): Promise<Department> => {
  const response = await api.get(`/companies/departments/${id}`);

  return response.data;
};

export type ICreateDepartment = { titles: string[]; userIds: string[] };
export const createDepartment = async (data: ICreateDepartment) => {
  const response = await api.post('/companies/departments', data);

  return response.data;
};

export const deleteDepartment = async (id: string) => {
  try {
    await api.delete('/companies/departments/' + id);
  } catch (error) {
    switch (error.response?.status) {
      case 404:
        throw new Error('Não foi possivel deletar a área de atuação.');
      default:
        throw new Error('Desculpe, ocorreu um erro ao tentar deletar a área de atuação.');
    }
  }
};
