import type { CreatePendencyDTO, UpdatePendencyDTO } from '../../dtos';
import type { TaskPendency } from '../../entities/TaskPendency';

export interface ITaskPendenciesRepository {
  create(data: CreatePendencyDTO): Promise<TaskPendency>;
  findByExternalId(externalId: string): Promise<TaskPendency | null>;
  findByTaskPendencyId(taskPendencyId: number): Promise<TaskPendency | null>;
  findByTaskId(taskId: number): Promise<TaskPendency[]>;
  findByTitle(title: string): Promise<TaskPendency[]>;
  update(data: UpdatePendencyDTO): Promise<TaskPendency>;
}
