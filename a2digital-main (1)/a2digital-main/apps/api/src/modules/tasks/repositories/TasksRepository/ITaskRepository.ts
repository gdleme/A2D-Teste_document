import type { DashboardCustomerTaskDTO } from 'src/modules/dashboard/dtos/DashboardCustomer.dto';
import type { ICreateTaskDTO, IUpdateTaskDTO } from 'src/modules/tasks/dtos';
import type { Task } from 'src/modules/tasks/entities/Task';
import type { IFindAllTasksByFiltersDTO } from '../../dtos/IFindAllTasksByFilters.dto';
import type { IFindByProjectIdAndFiltersDTO } from '../../dtos/IFindByProjectIdAndFilters.dto';

export interface ITaskRepository {
  findByExternalId(id: string): Promise<Task | null>;
  findByIdNav(idNav: string): Promise<Task | null>;
  findById(id: number): Promise<Task | null>;
  create(data: ICreateTaskDTO): Promise<Task>;
  findAll(): Promise<Task[]>;
  findByScopeId(scopeId: number): Promise<Task[]>;
  update(taskId: string, data: IUpdateTaskDTO): Promise<Task>;
  findAllByCompanyIdAndUserId(companyId: string): Promise<DashboardCustomerTaskDTO[]>;
  findBySearch(search: string): Promise<Task[]>;

  findAllByFilters(params: IFindAllTasksByFiltersDTO): Promise<Task[]>;

  findByProjectIdAndFilters(params: IFindByProjectIdAndFiltersDTO): Promise<Partial<Task>[]>;
}
