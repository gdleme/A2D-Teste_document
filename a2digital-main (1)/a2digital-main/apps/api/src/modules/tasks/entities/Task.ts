import type { Billing, ProjectStatus, TaskStatuses } from 'database';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import type { User } from 'src/modules/users/entities/User.entity';
import type { TaskDocument } from './TaskDocument';
import type { TaskPendency } from './TaskPendency';

export interface Task {
  id: number;
  idNav: string;
  externalId: string;
  scopeId: number;
  scope?: Scope;
  parentTaskId: number;
  institutionId: number;
  title: string;
  description: string;
  status: TaskStatuses;
  assignedTo: number;
  assignedUser?: User;
  operationalTicket: string;
  protocol: string;
  protocoled: Date | null;
  estimatedAt: Date | null;
  stepFlow: ProjectStatus;
  billing?: Partial<Billing> | null;
  serviceTitle: string | null;
  serviceCity: string | null;
  serviceUF: string | null;
  taskDocuments?: TaskDocument[];
  taskPendencies?: TaskPendency[];
  createdAt: Date;
  updatedAt: Date;
}
