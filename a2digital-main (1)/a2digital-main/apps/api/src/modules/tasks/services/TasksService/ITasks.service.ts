import type { User } from 'database';
import type { Task } from '../../entities/Task';

export const ITasksServiceToken = Symbol('ITasksService');

export interface ITasksService {
  findAll(params: ITasksService.FindAllParams): Promise<ITasksService.Result[]>;
}

export namespace ITasksService {
  export type FindAllParams = {
    per?: number;
    page?: number;
    user: Partial<User>;
    taskIds?: string[];
  };

  export type Result = Task;
}
