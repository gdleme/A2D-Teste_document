export enum LogEvents {
  LOGIN = 0,
  PROJECT_VIEW = 1
}

export interface Log {
  id: string;
  user_name: string;
  project_name: string | null;
  company_name: string | null;
  event: LogEvents;
  created_at: Date;
  updated_at: Date;
}
