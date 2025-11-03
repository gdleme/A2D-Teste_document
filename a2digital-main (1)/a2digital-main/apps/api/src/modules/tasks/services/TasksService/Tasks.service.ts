import { Inject, Injectable } from '@nestjs/common';
import type { ITaskRepository } from '../../repositories/TasksRepository/ITaskRepository';
import type { ITasksService } from './ITasks.service';

@Injectable()
export class TasksService implements ITasksService {
  constructor(
    @Inject('ITaskRepository')
    private readonly taskRepository: ITaskRepository
  ) {}
  public async findAll(params: ITasksService.FindAllParams): Promise<ITasksService.Result[]> {
    return this.taskRepository.findAllByFilters(params);
  }
}
