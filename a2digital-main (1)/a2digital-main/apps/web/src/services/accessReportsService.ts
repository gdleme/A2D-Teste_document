import { api } from './api';

export const getAccessReportsAllReports = async () => {
  const response = await api.get('/reports/access');

  return response.data;
};

export interface GetAccessReportsChart {
  endAt?: string;
  startAt?: string;
  type?: 'month' | 'year' | 'day';
  event: 'LOGIN' | 'PROJECT_VIEW';
}

export const getAccessReportsChart = async (query: GetAccessReportsChart) => {
  const params = new URLSearchParams();
  params.set('event', query.event);
  query.type && params.set('type', query.type);
  query.endAt && params.set('endAt', query.endAt);
  query.startAt && params.set('startAt', query.startAt);

  const response = await api.get(`/reports/access/chart?${params.toString()}`);

  return response.data;
};

export interface IListAllReports {
  q?: string;
  page: string;
  per: string;
}

export const listAllUserReports = async (query: IListAllReports) => {
  const params = new URLSearchParams();
  params.set('per', query.per);
  params.set('page', query.page);

  if (query.q) {
    params.set('q', query.q.toString());
  }

  const response = await api.get(`/reports/access/users?${params.toString()}`);

  return response.data;
};

export const getAllUserCompleteReports = async () => {
  const response = await api.get('/reports/access/users/complete-reports');

  return response.data;
};

export const getByUserIdReportsChart = async (userId: string, query: GetAccessReportsChart) => {
  const params = new URLSearchParams();
  params.set('event', query.event);
  query.type && params.set('type', query.type);
  query.endAt && params.set('endAt', query.endAt);
  query.startAt && params.set('startAt', query.startAt);

  const response = await api.get(`/reports/access/users/${userId}/chart?${params.toString()}`);

  return response.data;
};

export interface FindLogsByUserId {
  per: string;
  page: string;
  event: 'LOGIN' | 'PROJECT_VIEW';
}

export const findLogsByUserId = async (userId: string, query: FindLogsByUserId) => {
  const params = new URLSearchParams();
  params.set('event', query.event);
  query.per && params.set('per', query.per);
  query.page && params.set('page', query.page);

  const response = await api.get(`/reports/access/users/${userId}/logs?${params.toString()}`);

  return response.data;
};

export const listAllCompanyReports = async (query: IListAllReports) => {
  const params = new URLSearchParams();
  params.set('per', query.per);
  params.set('page', query.page);

  if (query.q) {
    params.set('q', query.q.toString());
  }

  const response = await api.get(`/reports/access/companies?${params.toString()}`);

  return response.data;
};

export const getAllCompanyCompleteReports = async () => {
  const response = await api.get('/reports/access/companies/complete-reports');

  return response.data;
};

export const getCompanyAccessReportsChart = async (query: GetAccessReportsChart) => {
  const params = new URLSearchParams();
  params.set('event', query.event);
  query.type && params.set('type', query.type);
  query.endAt && params.set('endAt', query.endAt);
  query.startAt && params.set('startAt', query.startAt);

  const response = await api.get(`/reports/access/companies/chart?${params.toString()}`);

  return response.data;
};

export const listAllProjectReports = async (query: IListAllReports) => {
  const params = new URLSearchParams();
  params.set('per', query.per);
  params.set('page', query.page);

  if (query.q) {
    params.set('q', query.q.toString());
  }

  const response = await api.get(`/reports/access/projects?${params.toString()}`);

  return response.data;
};

export const getAllProjectCompleteReports = async () => {
  const response = await api.get('/reports/access/projects/complete-reports');

  return response.data;
};

export const getProjectAccessReportsChart = async (query: Omit<GetAccessReportsChart, 'event'>) => {
  const params = new URLSearchParams();
  query.type && params.set('type', query.type);
  query.endAt && params.set('endAt', query.endAt);
  query.startAt && params.set('startAt', query.startAt);

  const response = await api.get(`/reports/access/projects/chart?${params.toString()}`);

  return response.data;
};

export const getByCompanyIdCompleteReports = async (companyId: string) => {
  const response = await api.get(`/reports/access/companies/${companyId}/complete-reports`);

  return response.data;
};

export interface GetByCompanyIdLogsParams {
  per: string;
  page: string;
  type: 'USER' | 'ORDER';
}

export const getByCompanyIdLogs = async (companyId: string, payload: GetByCompanyIdLogsParams) => {
  const params = new URLSearchParams();
  params.set('event', payload.type);
  params.set('page', payload.page);
  params.set('per', payload.per);

  const response = await api.get(
    `/reports/access/companies/${companyId}/logs?${params.toString()}`
  );

  return response.data;
};

export const getByCompanyIdAccessReportsChart = async (
  companyId: string,
  query: GetAccessReportsChart
) => {
  const params = new URLSearchParams();
  params.set('event', query.event);
  query.type && params.set('type', query.type);
  query.endAt && params.set('endAt', query.endAt);
  query.startAt && params.set('startAt', query.startAt);

  const response = await api.get(
    `/reports/access/companies/${companyId}/chart?${params.toString()}`
  );

  return response.data;
};

export const getByProjectIdCompleteReports = async (projectId: string) => {
  const response = await api.get(`/reports/access/projects/${projectId}/complete-reports`);

  return response.data;
};

export const getByProjectIdLogs = async (projectId: string, page: string, per: string) => {
  const params = new URLSearchParams();
  params.set('page', page);
  params.set('per', per);

  const response = await api.get(`/reports/access/projects/${projectId}/logs?${params.toString()}`);

  return response.data;
};

export const getByProjectIdAccessReportsChart = async (
  projectId: string,
  query: GetAccessReportsChart
) => {
  const params = new URLSearchParams();
  query.type && params.set('type', query.type);
  query.endAt && params.set('endAt', query.endAt);
  query.startAt && params.set('startAt', query.startAt);

  const response = await api.get(
    `/reports/access/projects/${projectId}/chart?${params.toString()}`
  );

  return response.data;
};
