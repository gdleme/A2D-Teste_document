import type { ProjectStatus, TaskStatuses } from 'database';

export interface ICreateTaskDTO {
  externalId: string;
  parentTaskId?: number | null;
  title: string;
  description: string;
  status: TaskStatuses;
  estimatedAt?: Date;
  scopeId: number | null;
  institutionId?: number | null;
  assignedTo?: number | null;
  operationalTicket?: string | null;
  protocol?: string;
  protocoled?: Date;
  serviceTitle?: string;
  serviceCity?: string;
  serviceUF?: string;
  stepFlow?: ProjectStatus;
  createdAt?: Date;
  updatedAt?: Date;
}
