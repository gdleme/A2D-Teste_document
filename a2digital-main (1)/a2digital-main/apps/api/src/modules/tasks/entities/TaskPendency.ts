import type { Protocol } from 'database';
import type { Task } from './Task';

export interface TaskPendency {
  id: number;
  idNav: string;
  title: string;
  taskId: number;
  protocol?: Partial<Protocol>;
  task?: Task;
  issueAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
