import type { ProjectStatus, TaskStatuses } from 'database';

export interface ICreateTaskDTO {
  externalId: string;
  parentTaskId?: number | null;
  title: string;
  description: string;
  estimatedAt?: Date | null;
  status: TaskStatuses;
  scopeId: number | null;
  institutionId?: number | null;
  assignedTo?: number | null;
  operationalTicket?: string | null;
  protocol?: string;
  protocoled?: Date;
  stepFlow: ProjectStatus;
  serviceTitle?: string;
  serviceCity?: string;
  serviceUF?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
