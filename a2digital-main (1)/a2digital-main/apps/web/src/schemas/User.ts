import type { Company } from './Company';

export type Role = 'ADMIN' | 'MANAGER' | 'COWORKER' | 'VISITOR' | 'OWNER';
type Type = 'A2' | 'CUSTOMER';

export interface User {
  id: string;
  name: string;
  email: string;
  type: Type;
  role: Role;
  company: Company | undefined;
  projects: { id: string; title: string; role: Role }[];
  count: { logs: number };
  created_at: string;
  createdAt: string;
  hasProjects?: boolean;
  hasGovernances?: boolean;
  updated_at: string;
  updatedAt: string;
}

export interface UserBulk {
  imported_quantity: number;
  not_imported_quantity: number;
  failed_imports: FailedImport[];
}

export interface FailedImport {
  email: string;
  reason: string;
}

export interface UserReport {
  id: string;
  status: string;
  filters: Record<string, any>;
  scheduling: Record<string, any>;
  created_by_id: string;
  created_by_name: string;
  created_at: string;
  updated_at: string;
}
