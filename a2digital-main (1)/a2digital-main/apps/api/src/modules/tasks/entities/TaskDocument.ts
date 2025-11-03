import type { Document } from 'database';
import type { Task } from './Task';

export interface TaskDocument {
  id: number;
  idNav: string;
  title: string;
  taskId: number;
  task?: Task;
  documentId: number;
  document?: Document;
  createdAt: Date;
  updatedAt: Date;
}
