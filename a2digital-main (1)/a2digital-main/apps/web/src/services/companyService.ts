import type { Company, CompanyWithProject } from '@/schemas';
import { api } from './api';

export const getCompanies = async (params?: { companyIds?: string[] }): Promise<Company[]> => {
  const response = await api.get('/companies', { params });
  return response.data;
};

export const searchCompanies = async (term: string): Promise<Company[]> => {
  const response = await api.get(`/companies/?term=${term}`);
  return response.data;
};

export const updateCompany = async (id: string, data: Partial<Company>): Promise<Company> => {
  const response = await api.put(`/companies/${id}`, data);
  return response.data;
};

export interface IGetCompaniesWithProjects {
  per?: number;
  page?: number;
  field?: string;
  taskPer?: number;
  cities?: string[];
  states?: string[];
  taskIds?: string[];
  companyId?: string;
  direction?: string;
  squadIds?: string[];
  scopeIds?: string[];
  projectIds?: string[];
  protocolIds?: string[];
  companyIds?: string[];
  paymentMethodIds?: string[];
  status?: string[];
  projectEndAt?: string;
  projectStartAt?: string;
}

export async function getCompaniesWithProjects(params: IGetCompaniesWithProjects) {
  const response = await api.get<CompanyWithProject>('/companies/projects', { params });

  return response.data;
}

export interface ICompanyProjectShare {
  role: string;
  name: string;
  email: string;
  message: string;
  companyIds: string[];
}
export async function companyProjectShare(params: ICompanyProjectShare) {
  const response = await api.post('/companies/projects/share', params);
  return response.data;
}
