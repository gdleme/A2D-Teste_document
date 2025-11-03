import type { Department } from './Department';
import type { TaskDocument } from './Document';

export enum EProjectStatus {
  OPENING = 0,
  ELABORATION = 1,
  PROTOCOL = 2,
  CONCLUSION = 3,
  SUSPENDED = 4
}

export enum ETaskStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  REJECTED = 'REJECTED',
  WAITING_FOR_CUSTOMER = 'WAITING_FOR_CUSTOMER',
  COMPLETED = 'COMPLETED',
  SUSPENDED = 'SUSPENDED',
  CLOSED = 'CLOSED'
}

export interface Project {
  data: {
    id: string;
    external_id: string;
    comercial_ticket: string;
    title: string;
    estimated_at: string;
    pending: boolean;
    status: string;
    created_at: string;
    commercials: {
      id: string;
      name: string;
      email: string;
      proposal: string;
      total_value: number;
      document_url: string;
      approved_at: string;
    }[];
    company: {
      id: string;
      name: string;
    };
    scopes: {
      id: string;
      title: string;
      tasks: {
        id: string;
        title: string;
        description: string;
        operational_ticket: string;
        status: ETaskStatus;
        protocol: string;
        protocoled: string;
        step_flow: string;
        service_title: string | null;
        service_city: string | null;
        service_uf: string | null;
        institution: {
          title: string;
        } | null;
        assigned_user: {
          name: string;
          email: string;
        };
        task_documents: TaskDocument[];
        task_pendencies: {
          id: string;
          title: string;
          issue_at: string;
          status: string;
          protocol: string;
          documents: { id: string; url: string }[];
          created_at: string;
        }[];
      }[];
    }[];
    user_projects: {
      id: string;
      name: string;
      role: 'OWNER' | 'VISITOR';
    }[];
    departments: {
      id: string;
      title: string;
    }[];
  };
}

export interface IListProjects {
  data: IListProjectsData[];
  meta: IListProjectsMeta;
  links: IListProjectsLinks;
}

export interface IListProjectsData {
  id: string;
  title: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface IListProjectsMeta {
  current_page: number;
  next_page: number | null;
  prev_page: number | null;
  total_count: number;
  total_pages: number;
}

export interface IListProjectsLinks {
  first: string;
  last: string;
  next: string | null;
  prev: string | null;
  self: string;
}

export interface ProjectAssociatedUsers extends Omit<Project['data'], 'company' | 'scopes'> {
  users: IUser[];
}

export interface ProjectAssociatedDepartments {
  project: { departments: Department[] & Omit<Project['data'], 'company' | 'scopes'> };
  failedAssociates: { message: string }[];
}

export interface IUser {
  id: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface CompanyWithProject {
  companies_with_projects: {
    id: string;
    name: string;
    projects: {
      id: string;
      title: string;
      scopes: Scope[];
      status: string;
      squad: string | null;
      proposal: string | null;
      payment_method: string | null;
      squad_leader: string | null;
      created_at: string;
    }[];
  }[];
  total_projects: number;
  total_companies: number;
}

export interface Scope {
  id: string;
  title: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  uf: string | null;
  city: string | null;
  updated_at: string;
  billing_balance?: number;
  protocol: string | null;
  observations: string | null;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
}

export interface UserProject {
  id: string;
  name: string;
  email: string;
  user_id: string;
  role: 'OWNER' | 'VISITOR';
  can_generate_reports: boolean;
  created_at: string;
  updated_at: string;
}

export type ProjectReport = {
  id: string;
  created_by_id: string;
  created_by_name: string;
  filters: Record<string, any>;
  scheduling: Record<string, any>;
  status: string;
  created_at: string;
  updated_at: string;
};

export interface ProjectDashboard {
  task_status: All;
  tasks_by_date: StartAtAndEndAt;
  tasks_by_service_uf_status: All;
  tasks_by_service_uf: { id: string; value: number }[];
}

export interface All {
  open: number;
  in_progress: number;
  rejected: number;
  waiting_for_customer: number;
  completed: number;
  suspended: number;
  closed: number;
  open_percentage: number;
  in_progress_percentage: number;
  rejected_percentage: number;
  waiting_for_customer_percentage: number;
  completed_percentage: number;
  suspended_percentage: number;
  closed_percentage: number;
  total_tasks: number;
}

export interface State {
  open: number;
  in_progress: number;
  rejected: number;
  waiting_for_customer: number;
  completed: number;
  suspended: number;
  closed: number;
  open_percentage: string;
  in_progress_percentage: string;
  rejected_percentage: string;
  waiting_for_customer_percentage: string;
  completed_percentage: string;
  suspended_percentage: string;
  closed_percentage: string;
  total_tasks: number;
}

export interface StartAtAndEndAt {
  open: number;
  in_progress: number;
  rejected: number;
  waiting_for_customer: number;
  completed: number;
  suspended: number;
  closed: number;
  open_percentage: number;
  in_progress_percentage: number;
  rejected_percentage: number;
  waiting_for_customer_percentage: number;
  completed_percentage: number;
  suspended_percentage: number;
  closed_percentage: number;
  total_tasks: number;
}
