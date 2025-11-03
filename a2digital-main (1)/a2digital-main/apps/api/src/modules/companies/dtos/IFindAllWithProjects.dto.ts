import type { User } from 'database';

export interface IFindAllWithProjectsDTO {
  per?: number;
  page?: number;
  userId: string;
  states?: string[];
  cities?: string[];
  taskIds?: string[];
  squadIds?: string[];
  companyId?: string;
  status?: string[];
  projectEndAt?: string;
  scopeIds?: string[];
  projectStartAt?: string;
  companyIds?: string[];
  projectIds?: string[];
  protocolIds?: string[];
  paymentMethodIds?: string[];
  order?: { field: string; direction: 'asc' | 'desc' };
}
