import { Department } from './Department';
import type { Log } from './Log';

export interface AccessReport {
  user: User;
  userAccess: UserAccess;
  companyAccess: CompanyAccess;
  company: Company;
}

export interface User {
  percentage: string;
  activeTotal: number;
  currentMonth: number;
  previousMonth: number;
}

export interface UserAccess {
  percentage: string;
  accessTotal: number;
  currentMonth: number;
  previousMonth: number;
}

export interface CompanyAccess {
  projectTotal: number;
  name: string;
  accessTotal: number;
  currentMonth: number;
  orderCount: number;
}

export interface Company {
  name: string;
  projectTotal: number;
  ongoingProjects: number;
  completedProjects: number;
}

export interface AccessReportChart {
  chart: { period: string; count: number; year?: number }[];
  day: { count: number; date: string; project_name: string };
  month: { count: number; month: string; project_name: string; date: string };
}

export interface AccessReportUser {
  id: string;
  name: string;
  email: string;
  total_access: number;
  role: string;
  company: { id: string; name: string };
  created_at: Date;
  updated_at: Date;
}

export interface AccessReportUserComplete {
  user: User;
  external: ExternalUser;
  internal: InternalUser;
}

export interface User {
  percentage: string;
  active_total: number;
  current_month: number;
  previous_month: number;
}

export interface ExternalUser {
  id: string;
  name: string;
  role: string;
  access_total: number;
  company_name: string;
  departments: { id: string; title: string }[];
}

export interface InternalUser {
  id: string;
  name: string;
  role: string;
  access_total: number;
  company_name: string;
  departments: { id: string; name: string }[];
}

export interface AccessReportCompany extends Company {
  id: string;
  name: string;
  document: string;
  logs: Log[];
  total_access: number;
  netoffice_integration: boolean;
  total_order: number;
  total_user: number;
  created_at: Date;
  updated_at: Date;
}

export interface AccessReportCompanyComplete {
  companies: {
    percentage: number;
    order_count: number;
    access_count: number;
    company_integration_count: number;
    current_month_count: number;
    previous_month_count: number;
  };
  top_month_company: {
    name: string;
    access_count: number;
    current_month_count: number;
    order_count: number;
  };
}

export interface AccessReportProject {
  id: string;
  title: string;
  pending: boolean;
  status: string;
  comercial_ticket_number: string;
  company: Company;
  logs: {
    id: string;
    user_name: string;
    company_name: string;
    event: string;
    created_at: string;
    updated_at: string;
  }[];
  total_access: number;
  created_at: string;
  updated_at: string;
}

export interface AccessReportProjectComplete {
  project: {
    percentage: string;
    current_month_count: number;
    previous_month_count: number;
    current_month_task_count: number;
  };
  top_project: {
    project_name: string;
    current_month_count: number;
    total_project_view_count: number;
  };
}

export interface GetByCompanyIdAccessReportsResponse {
  id: string;
  name: string;
  document: string;
  total_access: number;
  total_users: number;
  total_projects: number;
  most_accessed_project_name: string;
}

export interface GetByCompanyIdLogs {
  id: string;
  name: string;
  total_access: number;
  created_at: Date;
  updated_at: Date;
}

export interface GetByProjectIdAccessReportsResponse {
  id: string;
  title: string;
  total_access: number;
  most_accessed_user_name: number;
  company_name: string;
  created_at: Date;
  updated_at: Date;
}

export interface GetByProjectIdLogsResponse {
  id: string;
  user_name: string;
  created_at: Date;
  updated_at: Date;
}
