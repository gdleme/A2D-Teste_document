import { api } from './api';

export class ReportsService implements IReportsService {
  public async create(params: IReportsService.CreateParams): Promise<void> {
    return api.post('/reports', params);
  }

  public static getReports() {
    return fetch('/api/reports').then((res) => res.json());
  }

  public async delete(id: string): Promise<void> {
    return api.delete(`/reports/${id}`).then((res) => res.data);
  }
}

export type IReportsService = {
  create(params: IReportsService.CreateParams): Promise<void>;
};

export namespace IReportsService {
  export type CreateParams = {
    filters: {
      states?: string[];
      cities?: string[];
      status?: string[];
      taskIds?: string[];
      squadIds?: string[];
      projectEndAt?: string;
      projectStartAt?: string;
      projectIds?: string[];
      companyIds?: string[];
      scopeIds?: string[];
      protocolIds?: string[];
      paymentMethodIds?: string[];
    };
    message: string;
    emails: string[];
    scheduling?: Record<string, any>;
  };
}
