import type { ICreateTaskDTO, IUpdateTaskDTO } from 'src/modules/tasks/dtos';
import type { Task } from 'src/modules/tasks/entities/Task';
import type { IFindByProjectIdAndFiltersDTO } from '../../dtos/IFindByProjectIdAndFilters.dto';

export interface ITaskRepository {
  findByProjectIdAndFilters(params: IFindByProjectIdAndFiltersDTO): Promise<Partial<Task>[]>;
  create(data: ICreateTaskDTO): Promise<Task>;
  findByExternalId(id: string): Promise<Task | null>;
  findByScopeId(scopeId: number): Promise<Task[]>;
  update(taskId: string, data: IUpdateTaskDTO): Promise<Task>;
  findAll(): Promise<Task[]>;
  findPossiblePendencies(): Promise<Task[]>;
}
