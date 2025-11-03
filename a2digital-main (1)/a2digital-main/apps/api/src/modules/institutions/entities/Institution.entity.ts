import type { Task } from 'src/modules/tasks/entities/Task';

export interface Institution {
  id: number;
  idNav: string;
  title: string;
  tasks?: Task[];
  createdAt: Date;
  updatedAt: Date;
}
