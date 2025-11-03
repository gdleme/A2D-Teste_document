import type {
  AccessReport,
  AccessReportChart,
  AccessReportCompany,
  AccessReportCompanyComplete,
  AccessReportProject,
  AccessReportProjectComplete,
  AccessReportUser,
  AccessReportUserComplete,
  GetByCompanyIdAccessReportsResponse,
  GetByCompanyIdLogs,
  GetByProjectIdAccessReportsResponse,
  GetByProjectIdLogsResponse
} from '@/schemas/AccessReport';
import type { Log } from '@/schemas/Log';
import type { IListPricesMeta } from '@/schemas/Price';
import {
  type FindLogsByUserId,
  type GetAccessReportsChart,
  type GetByCompanyIdLogsParams,
  type IListAllReports,
  findLogsByUserId,
  getAccessReportsAllReports,
  getAccessReportsChart,
  getAllCompanyCompleteReports,
  getAllProjectCompleteReports,
  getAllUserCompleteReports,
  getByCompanyIdAccessReportsChart,
  getByCompanyIdCompleteReports,
  getByCompanyIdLogs,
  getByProjectIdAccessReportsChart,
  getByProjectIdCompleteReports,
  getByProjectIdLogs,
  getByUserIdReportsChart,
  getCompanyAccessReportsChart,
  getProjectAccessReportsChart,
  listAllCompanyReports,
  listAllProjectReports,
  listAllUserReports
} from '@/services/accessReportsService';
import { useQuery } from '@tanstack/react-query';

export function useAccessReportsGetAll() {
  const { data } = useQuery<AccessReport>({
    queryKey: ['access-reports'],
    queryFn: getAccessReportsAllReports
  });

  return { data: data ?? ({} as AccessReport) };
}

export interface IUseAccessReportsChart {
  endAt?: string;
  startAt?: string;
  type?: 'month' | 'year' | 'day';
  event: 'LOGIN' | 'PROJECT_VIEW';
}

export function useAccessReportsChart(params: IUseAccessReportsChart) {
  const { data } = useQuery<AccessReportChart>({
    queryKey: ['access-reports', 'chart', { ...params }],
    queryFn: () => getAccessReportsChart(params)
  });

  return { data: data ?? ({} as AccessReportChart) };
}

export function userListAllUserReports(params: IListAllReports) {
  const { data, isLoading } = useQuery<{ data: AccessReportUser[]; meta: IListPricesMeta }>({
    queryKey: ['access-reports', 'users', { ...params }],
    queryFn: () => listAllUserReports(params)
  });

  return { data: data?.data ?? [], isLoading, count: data?.meta?.total_count ?? [] };
}

export function useGetAllUserCompleteReports() {
  const { data, isLoading } = useQuery<AccessReportUserComplete>({
    queryKey: ['access-reports', 'users', 'complete-reports'],
    queryFn: () => getAllUserCompleteReports()
  });

  return { data: data ?? ({} as AccessReportUserComplete), isLoading };
}

export function useGetAllCompanyCompleteReports() {
  const { data, isLoading } = useQuery<AccessReportCompanyComplete>({
    queryKey: ['access-reports', 'companies', 'complete-reports'],
    queryFn: () => getAllCompanyCompleteReports()
  });

  return { data: data ?? ({} as AccessReportCompanyComplete), isLoading };
}

export function useGetByUserIdReportsChart(userId: string, params: GetAccessReportsChart) {
  const { data = {} as AccessReportChart, isLoading } = useQuery<AccessReportChart>({
    enabled: Boolean(userId),
    queryKey: ['access-reports', 'chart', userId, { ...params }],
    queryFn: () => getByUserIdReportsChart(userId, params)
  });

  return { data, isLoading };
}

export function useFindLogsByUserId(userId: string, params: FindLogsByUserId) {
  const { data = [], isLoading } = useQuery<Log[]>({
    enabled: Boolean(userId),
    queryKey: ['access-reports', 'users', 'logs', userId, { ...params }],
    queryFn: () => findLogsByUserId(userId, params)
  });

  return { data, isLoading };
}

export function userListAllCompanyReports(params: IListAllReports) {
  const { data, isLoading } = useQuery<{ data: AccessReportCompany[]; meta: IListPricesMeta }>({
    queryKey: ['access-reports', 'companies', { ...params }],
    queryFn: () => listAllCompanyReports(params)
  });

  return { data: data?.data ?? [], isLoading, count: data?.meta?.total_count ?? [] };
}

export function useGetCompanyReportsChart(params: GetAccessReportsChart) {
  const { data = {} as AccessReportChart, isLoading } = useQuery<AccessReportChart>({
    queryKey: ['access-reports', 'companies', 'chart', { ...params }],
    queryFn: () => getCompanyAccessReportsChart(params)
  });

  return { data, isLoading };
}

export function userListAllProjectReports(params: IListAllReports) {
  const { data, isLoading } = useQuery<{ data: AccessReportProject[]; meta: IListPricesMeta }>({
    queryKey: ['access-reports', 'projects', { ...params }],
    queryFn: () => listAllProjectReports(params)
  });

  return { data: data?.data ?? [], isLoading, count: data?.meta?.total_count ?? [] };
}

export function useGetAllProjectCompleteReports() {
  const { data, isLoading } = useQuery<AccessReportProjectComplete>({
    queryKey: ['access-reports', 'projects', 'complete-reports'],
    queryFn: () => getAllProjectCompleteReports()
  });

  return { data: data ?? ({} as AccessReportProjectComplete), isLoading };
}

export function useGetProjectReportsChart(params: Omit<GetAccessReportsChart, 'event'>) {
  const { data = {} as AccessReportChart, isLoading } = useQuery<AccessReportChart>({
    queryKey: ['access-reports', 'projects', 'chart', { ...params }],
    queryFn: () => getProjectAccessReportsChart(params)
  });

  return { data, isLoading };
}

export function useGetByCompanyIdCompleteReportsChart(companyId: string) {
  const { data = {} as GetByCompanyIdAccessReportsResponse, isLoading } =
    useQuery<GetByCompanyIdAccessReportsResponse>({
      enabled: Boolean(companyId),
      queryKey: ['access-reports', 'companies', companyId, 'complete-reports'],
      queryFn: () => getByCompanyIdCompleteReports(companyId)
    });

  return { data, isLoading };
}

export function useGetByCompanyIdLogs(companyId: string, params: GetByCompanyIdLogsParams) {
  const { data = [], isLoading } = useQuery<GetByCompanyIdLogs[]>({
    enabled: Boolean(companyId),
    queryKey: ['access-reports', 'companies', companyId, 'logs', { ...params }],
    queryFn: () => getByCompanyIdLogs(companyId, params)
  });

  return { data, isLoading };
}

export function useGetByCompanyIdAccessReportsChart(
  companyId: string,
  params: GetAccessReportsChart
) {
  const { data = {} as AccessReportChart, isLoading } = useQuery<AccessReportChart>({
    enabled: Boolean(companyId),
    queryKey: ['access-reports', 'companies', companyId, 'chart', { ...params }],
    queryFn: () => getByCompanyIdAccessReportsChart(companyId, params)
  });

  return { data, isLoading };
}

export function useGetByProjectIdCompleteReportsChart(projectId: string) {
  const { data = {} as GetByProjectIdAccessReportsResponse, isLoading } =
    useQuery<GetByProjectIdAccessReportsResponse>({
      enabled: Boolean(projectId),
      queryKey: ['access-reports', 'projects', projectId, 'complete-reports'],
      queryFn: () => getByProjectIdCompleteReports(projectId)
    });

  return { data, isLoading };
}

export function useGetByProjectIdLogs(projectId: string, page: string, per: string) {
  const { data = [], isLoading } = useQuery<GetByProjectIdLogsResponse[]>({
    enabled: Boolean(projectId),
    queryKey: ['access-reports', 'projects', projectId, { page, per }],
    queryFn: () => getByProjectIdLogs(projectId, page, per)
  });

  return { data, isLoading };
}

export function useGetByProjectIdAccessReportsChart(
  projectId: string,
  params: GetAccessReportsChart
) {
  const { data = {} as AccessReportChart, isLoading } = useQuery<AccessReportChart>({
    enabled: Boolean(projectId),
    queryKey: ['access-reports', 'projects', projectId, 'chart', { ...params }],
    queryFn: () => getByProjectIdAccessReportsChart(projectId, params)
  });

  return { data, isLoading };
}
