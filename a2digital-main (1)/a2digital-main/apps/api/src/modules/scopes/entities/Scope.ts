import type { Project } from 'src/modules/projects/entities/Project';
import type { Task } from 'src/modules/tasks/entities/Task';

export interface Scope {
  id: number;
  idNav: string;
  externalId: string;
  title: string;
  projectId: number;
  project?: Project;
  tasks?: Array<Partial<Task>>;
  createdAt: Date;
  updatedAt: Date;
}
