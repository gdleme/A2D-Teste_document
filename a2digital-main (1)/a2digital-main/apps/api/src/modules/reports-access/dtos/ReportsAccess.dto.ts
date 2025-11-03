import type { LogEvents, Roles } from 'database';

export interface TopCompanyByLoginEventCountResponseDTO {
  companyId: number;
  companyName: string;
  accessCount: number;
  currentMonth: number;
  orderCount: number;
}

export interface FindByIdCompanyProjectViewEventDTO {
  per: string;
  page: string;
  companyId: number;
}

export interface FindByIdCompanyLoginEventDTO extends FindByIdCompanyProjectViewEventDTO {}

export interface IListUserReportAccessDTO {
  q?: string;
  per: number;
  page: number;
}

export interface FindLogsByUserIdByFiltersDTO {
  per: string;
  page: string;
  event: LogEvents;
}

export interface TopMonthByAccessCountResponseDTO {
  month: string;
  count: number;
}

export interface CompanyTopMonthByAccessCountResponseDTO {
  month: string;
  count: number;
  company_id: number;
}

export interface TopDayByAccessCountResponseDTO {
  date: Date;
  count: number;
}

export interface CompanyTopDayByAccessCountResponseDTO {
  date: Date;
  count: number;
  company_id: number;
}

export interface TopMonthByOrderCountResponseDTO {
  date: Date;
  count: number;
  project_name: string;
}

export interface CompanyTopMonthByOrderCountResponseDTO {
  date: Date;
  count: number;
  project_name: string;
  company_id: number;
}

export interface LogCountsResponseDTO {
  year?: number;
  count: number;
  period: number;
}

export interface CompanyLogCountsResponseDTO {
  year?: number;
  company_id: number;
  count: number;
  period: number;
}

export interface ProjectLogCountsResponseDTO {
  count: number;
  period: number;
}

export interface GetLogCountsByPeriodDTO {
  userId?: number;
  endAt?: string;
  startAt?: string;
  event: LogEvents;
  type?: 'year' | 'month' | 'day';
}

export interface GetCompanyLogCountsByPeriodDTO {
  endAt?: string;
  startAt?: string;
  event: LogEvents;
  type?: 'year' | 'month' | 'day';
  companyId?: number;
}

export interface GetProjectLogCountsByPeriodDTO {
  projectId?: number;
  endAt?: string;
  startAt?: string;
  type?: 'year' | 'month' | 'day';
}

export interface TopDayByOrderCountResponseDTO {
  date: Date;
  count: number;
  project_name: string;
}

export interface CompanyTopDayByOrderCountResponseDTO {
  date: Date;
  count: number;
  project_name: string;
  company_id: number;
}

export interface TopUserByLoginCountForMonthResponseDTO {
  id: number;
  id_nav: string;
  role: Roles;
  name: string;
  count: number;
  company_name: string;
}

export interface CompanyLoginEventCountResponseDTO {
  accessCount: number;
  currentMonth: number;
  previousMonth: number;
}

export interface ProjectViewEventCountResponseDTO {
  name: string;
  totalProjectView: number;
  currentMonthCount: number;
}

export interface LoginEventCountResponseDTO {
  accessCount: number;
  currentMonth: number;
  previousMonth: number;
}

export interface GetCompanyAccessLogsDTO {
  q?: string;
  per?: string;
  page?: string;
}

export interface CompanyAccessLogsResponseDTO {
  id: string;
  name: string;
  document: string;
  created_at: Date;
  updated_at: Date;
}

export interface ProjectTopMonthByProjectViewCountResponseDTO {
  month: string;
  count: number;
  project_id: number;
}

export interface ProjectDayMonthByProjectViewCountResponseDTO {
  date: Date;
  count: number;
  project_id: number;
  project_name: string;
}

export interface ProjectTopMonthByProjectViewResponseDTO {
  projectName: string;
  currentMonthCount: number;
  totalProjectViewCount: number;
}

export interface FindByIdCompanyProjectViewEventResponseDTO {
  id: string;
  name: string;
  total_access: number;
  created_at: Date;
  updated_at: Date;
}

export interface FindByIdCompanyLoginEventResponseDTO
  extends FindByIdCompanyProjectViewEventResponseDTO {}

export interface GetUserAccessDataByProjectIdDTO {
  per: string;
  page: string;
  projectId: number;
}

export interface FindByProjectIdWithEventCountResponseDTO {
  projectName: string;
  count: number;
}

export interface GetUserAccessDataByProjectIdResponseDTO {
  id: string;
  user_name: string;
  created_at: Date;
  updated_at: Date;
}
