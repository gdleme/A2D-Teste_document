import type { AxiosResponse } from 'axios';

import { api } from './api';

import { queryClient } from '@/providers';
import type {
  CustomerGovernanceLicense,
  GetGovernance,
  Governance,
  GovernanceWithStateRegistration,
  ListGovernance
} from '@/schemas/Governance';

export class GovernanceService implements IGovernanceService {
  public async create(
    body: IGovernanceService.CreateGovernanceBody
  ): Promise<IGovernanceService.CreateGovernanceResponse> {
    const response = await api.post('/corporate/governance', body);

    return response.data;
  }

  public async update({
    id,
    ...body
  }: IGovernanceService.UpdateGovernanceBody): Promise<IGovernanceService.UpdateGovernanceResponse> {
    const response = await api.put('/corporate/governance/' + id, body);

    return response.data;
  }

  public async getGovernances(
    params?: IGovernanceService.ListGovernanceParams
  ): Promise<IGovernanceService.GetGovernanceResponse> {
    const response = await api.get('/corporate/governance', { params });

    return response.data;
  }

  public async getGovernance(id: string): Promise<IGovernanceService.GovernanceResponse> {
    const response = await api.get(`/corporate/governance/${id}`);

    return response.data;
  }

  public async getGovernanceDetails(
    id: string
  ): Promise<IGovernanceService.GovernanceDetailsResponse> {
    const response = await api.get(`/corporate/governance/${id}/details`);

    return response.data;
  }

  public async getGovernanceCnpjs(): Promise<IGovernanceService.GetGovernanceCnpjsResponse> {
    const response = await api.get('/corporate/governance/list/cnpjs');

    return response.data;
  }

  public async includeDataField<T>(category: EGovernanceCategories, governanceId: string, data: T) {
    const form = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      form.append(key, value);
    });

    return api.post(`/corporate/governance/${category}/${governanceId}`, form).then((response) => {
      queryClient.invalidateQueries([category, 'governance', governanceId]);

      return response;
    });
  }

  async getFieldHistory<T>(
    category: EHistoryCategories,
    governanceId: string,
    params?: IGovernanceService.FieldFilters
  ): Promise<T> {
    const response = await api.get(`/corporate/governance/history/${category}/${governanceId}`, {
      params
    });

    return response.data;
  }

  public async getGovernanceExtract<T>(governanceId: string): Promise<T> {
    const response = await api.get(`/corporate/governance/extract/${governanceId}`);

    return response.data;
  }

  public async updateFieldHistory<T>(
    category: EGovernanceCategories,
    governanceId: string,
    data: T
  ) {
    await api.put(`/corporate/governance/${category}/${governanceId}`, data).then((response) => {
      queryClient.invalidateQueries([category, 'governance', governanceId]);

      return response;
    });
  }

  public async delete(id: string) {
    await api.delete(`/corporate/governance/${id}`).then((response) => {
      queryClient.invalidateQueries(['governances', { page: 1, per: 99999 }]);

      return response;
    });
  }

  public async bulkCreate(file: File) {
    const response = await api.postForm('/corporate/governance/bulk-create', { file });

    return response.data;
  }

  async uploadHistoryGovernanceDocument(
    data: IGovernanceService.UploadHistoryGovernanceDocumentData
  ): Promise<IGovernanceService.UploadHistoryGovernanceDocumentResponse> {
    const response = await api.postForm(
      `/corporate/governance/documents/history/${data.id}`,
      data.body
    );

    return response.data;
  }

  public async historyGovernanceDocumentDownload(
    payload: IGovernanceService.HistoryGovernanceDocumentDownloadBody
  ) {
    return api.get(
      `/corporate/governance/documents/history/${payload.documentId}/download?category=${payload.category}&cnpj=${payload.cnpj}`
    );
  }

  public async historyGovernanceDocumentDelete(
    payload: IGovernanceService.HistoryGovernanceDocumentDeleteBody
  ) {
    return api.delete(
      `/corporate/governance/documents/history/${payload.documentId}/download?category=${payload.category}&cnpj=${payload.cnpj}`
    );
  }

  public async historyGovernanceDocumentUpload(
    payload: IGovernanceService.HistoryGovernanceDocumentUploadBody
  ) {
    const data = { category: payload.category, cnpj: payload.cnpj, file: payload.file };

    return api.postForm(`/corporate/governance/documents/history/${payload.historyId}`, data);
  }

  public async historyGovernanceLicense(payload: IGovernanceService.HistoryGovernanceLicense) {
    const formData = new FormData();

    payload.documents.forEach((doc) => formData.append('documents', doc));

    formData.append('license_id', payload.licenseId);

    payload.status && formData.append('status', payload.status);

    formData.append('operated_at', payload.operatedAt.toISOString());

    payload.expiredAt && formData.append('expired_at', payload.expiredAt.toISOString());

    return api.postForm(`/corporate/governance/history/licenses/${payload.governanceId}`, formData);
  }

  public async getHistoryGovernanceLicense(
    payload?: IGovernanceService.GetHistoryGovernanceLicense
  ) {
    const response = await api.get<CustomerGovernanceLicense[]>(
      `/corporate/governance/history/licenses?search=${payload?.search ?? ''}`
    );

    return response.data;
  }

  public async createHistoryGovernanceStateRegistration(governanceId: string): Promise<void> {
    return api
      .post(`/corporate/governance/history/state-registrations/${governanceId}`)
      .then((response) => {
        queryClient.invalidateQueries(['governances', { page: 1, per: 99999 }]);

        return response.data;
      });
  }

  public async updateHistoryGovernanceStateRegistration(governanceId: string): Promise<void> {
    return api
      .patch(`/corporate/governance/history/state-registrations/${governanceId}/revalidate`)
      .then((response) => {
        queryClient.invalidateQueries(['governances', { page: 1, per: 99999 }]);

        return response.data;
      });
  }

  public async getGovernancesWithStateRegistration(
    params: IGovernanceService.GetGovernancesWithStateRegistrationQuery
  ): Promise<IGovernanceService.GetGovernancesWithStateRegistrationResponse> {
    return api
      .get('/corporate/governance/list/state-registrations', { params })
      .then((response) => response.data);
  }
}

export interface IGovernanceService {
  create(
    body: IGovernanceService.CreateGovernanceBody
  ): Promise<IGovernanceService.CreateGovernanceResponse>;

  bulkCreate(file: File): Promise<any>;

  update({
    id,
    ...body
  }: IGovernanceService.UpdateGovernanceBody): Promise<IGovernanceService.UpdateGovernanceResponse>;

  getGovernances(
    params?: IGovernanceService.ListGovernanceParams
  ): Promise<IGovernanceService.GetGovernanceResponse>;

  getGovernanceDetails(id: string): Promise<IGovernanceService.GovernanceDetailsResponse>;

  getGovernanceCnpjs(): Promise<IGovernanceService.GetGovernanceCnpjsResponse>;

  getGovernance(id: string): Promise<IGovernanceService.GovernanceResponse>;

  includeDataField<T>(category: EGovernanceCategories, governanceId: string, data: T): Promise<any>;

  getFieldHistory<T>(
    category: EHistoryCategories,
    governanceId: string,
    params?: IGovernanceService.FieldFilters
  ): Promise<T>;

  getGovernanceExtract<T>(governanceId: string): Promise<T>;

  updateFieldHistory<T>(
    category: EGovernanceCategories,
    governanceId: string,
    data: T
  ): Promise<void>;

  delete(id: string): Promise<void>;

  uploadHistoryGovernanceDocument(
    data: IGovernanceService.UploadHistoryGovernanceDocumentData
  ): Promise<IGovernanceService.UploadHistoryGovernanceDocumentResponse>;

  historyGovernanceDocumentDownload<T, R>(
    payload: IGovernanceService.HistoryGovernanceDocumentDownloadBody
  ): Promise<AxiosResponse<T, R>>;

  historyGovernanceDocumentDelete<T, R>(
    payload: IGovernanceService.HistoryGovernanceDocumentDeleteBody
  ): Promise<AxiosResponse<T, R>>;

  historyGovernanceDocumentUpload<T, R>(
    payload: IGovernanceService.HistoryGovernanceDocumentUploadBody
  ): Promise<AxiosResponse<T, R>>;

  historyGovernanceLicense<T, R>(
    payload: IGovernanceService.HistoryGovernanceLicense
  ): Promise<AxiosResponse<T, R>>;

  getHistoryGovernanceLicense(
    payload?: IGovernanceService.GetHistoryGovernanceLicense
  ): Promise<IGovernanceService.CustomerGovernanceLicenseResponse>;

  createHistoryGovernanceStateRegistration(governanceId: string): Promise<void>;

  updateHistoryGovernanceStateRegistration(governanceId: string): Promise<void>;

  getGovernancesWithStateRegistration(
    params: IGovernanceService.GetGovernancesWithStateRegistrationQuery
  ): Promise<IGovernanceService.GetGovernancesWithStateRegistrationResponse>;
}

export namespace IGovernanceService {
  export type ListGovernanceParams = {
    per?: number;
    page?: number;
    cnpj?: string;
    companyId?: string;
  };

  export type GetGovernanceResponse = ListGovernance[];

  export type GovernanceDetailsResponse = Governance;

  export type GetGovernanceCnpjsResponse = { cnpj: string; id: string }[];

  export type CreateGovernanceBody = {
    cnpj: string;
    net_office_client_id: string;
    notification_recipients: string[];
  };

  export type CreateGovernanceResponse = {
    id: string;
    legal_name: string;
  };

  export type UpdateGovernanceBody = {
    id: string;
    is_active?: boolean;
    net_office_client_id: string;
    notification_recipients?: string[];
    is_active_state_registration?: boolean;
    is_active_municipal_registration?: boolean;
  };

  export type UpdateGovernanceResponse = {
    id: string;
    legal_name: string;
  };

  export type GovernanceResponse = GetGovernance;

  export type FieldFilters = {
    search?: string;
    sort_by?: string;
    order_by?: 'asc' | 'desc';
    created_at?: 'asc' | 'desc';
  };

  export type UploadHistoryGovernanceDocumentData = {
    id: string;
    body: {
      file: File;
      category: EGovernanceCategories;
      cnpj: string;
    };
  };

  export type UploadHistoryGovernanceDocumentResponse = {
    id: string;
  };

  export type HistoryGovernanceDocumentDownloadBody = {
    documentId: string;
    category: string;
    cnpj: string;
  };

  export type HistoryGovernanceDocumentDeleteBody = {
    documentId: string;
    category: string;
    cnpj: string;
  };

  export type HistoryGovernanceDocumentUploadBody = {
    file: File;
    historyId: string;
    category: string;
    cnpj: string;
  };

  export type HistoryGovernanceLicense = {
    expiredAt: Date;
    operatedAt: Date;
    documents: File[];
    status: string;
    licenseId: string;
    governanceId: string;
  };

  export type GetHistoryGovernanceLicense = {
    search?: string;
  };

  export type CustomerGovernanceLicenseResponse = CustomerGovernanceLicense[];

  export type GetGovernancesWithStateRegistrationQuery = {
    search?: string;
    sort_by?: string;
    company_id?: string;
    sort_order?: 'asc' | 'desc';
    status?: 'ACTIVE' | 'CLOSED' | 'SUSPENDED' | 'NONE' | 'INACTIVE' | 'DOWNLOADED';
  };

  export type GetGovernancesWithStateRegistrationResponse = GovernanceWithStateRegistration[];
}

export enum EGovernanceCategories {
  SOCIAL_REASON = 'social_reason',
  ADDRESS = 'address',
  LEGAL_NAME = 'local-names',
  JURIDICAL_NATURE = 'juridical_nature',
  SOCIAL_PURPOSE = 'social_purpose',
  CNAE = 'cnae',
  LICENSES = 'licenses',
  SHARE_CAPITAL = 'share_capital',
  MANAGEMENT = 'management',
  BRANCHES = 'branches',
  CNPJ_STATUS = 'cnpj_status',
  STATE_REGISTRATION = 'state_registration',
  MUNICIPAL_REGISTRATION = 'municipal_registration',
  NIRE = 'nire'
}

export enum EHistoryCategories {
  ADDRESS = 'addresses',
  LEGAL_NAME = 'legal-names',
  CNAE = 'cnaes',
  COMPANY_TYPE_AND_NIRE = 'nire-company-type',
  LICENSE = 'licenses',
  MANAGEMENT = 'management',
  PURPOSE = 'purpose',
  SHARE_CAPITAL = 'share-capital',
  BRANCH = 'branches',
  STATE_REGISTRATION = 'state-registrations',
  MUNICIPAL_REGISTRATION = 'municipal-registrations'
}
