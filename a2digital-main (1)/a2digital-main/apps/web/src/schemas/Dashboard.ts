import type { CustomerGovernanceLicense } from '@/schemas/Governance';

export interface A2Dashboard {
  users: {
    total_users: number;
    active_users: number;
    inactive_users: number;
  };
  governances: {
    total_governances: number;
    active_governances: number;
    inactive_governances: number;
  };
  projects: number;
  companies: number;
  task: {
    open: number;
    inProgress: number;
    completed: number;
  };
}

export interface CustomerDashboard {
  count_projects: number;
  count_companies: number;
  project_status: {
    opening: number;
    conclusion: number;
    in_progress: number;
  };
  task_status: {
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
  };
  tasks_by_date: CustomerDashboard['task_status'];
  tasks_by_service_uf: { id: string; value: number }[];
  tasks_by_service_uf_status: CustomerDashboard['task_status'];
}
