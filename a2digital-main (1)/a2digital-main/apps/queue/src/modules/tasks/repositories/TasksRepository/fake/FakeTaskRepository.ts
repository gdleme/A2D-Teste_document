import { Inject } from '@nestjs/common';
import { ProjectStatus, TaskStatuses } from 'database';
import type { IInstitutionsRepository } from 'src/modules/institutions/repositories/IInstitutions.repository';
import type { ICreateTaskDTO, IUpdateTaskDTO } from 'src/modules/tasks/dtos';
import type { IFindByProjectIdAndFiltersDTO } from 'src/modules/tasks/dtos/IFindByProjectIdAndFilters.dto';
import type { Task } from 'src/modules/tasks/entities/Task';
import type { ITaskRepository } from '../ITaskRepository';

export class FakeTaskRepository implements ITaskRepository {
  constructor(
    @Inject('IInstitutionsRepository') private institutionsRepository: IInstitutionsRepository
  ) {}

  private tasks: Task[] = [];

  public async create(data: ICreateTaskDTO): Promise<Task> {
    const task = {
      id: this.tasks.length + 1,
      idNav: (this.tasks.length + 1).toString(),
      scopeId: data.scopeId,
      externalId: data.externalId,
      title: data.title,
      description: data.description,
      status: data.status,
      assignedTo: data.assignedTo,
      operationalTicket: data.operationalTicket,
      protocol: data.protocol,
      institutionId: data.institutionId,
      protocoled: data.protocoled,
      parentTaskId: data.parentTaskId,
      estimatedAt: data.estimatedAt ? data.estimatedAt : null,
      stepFlow: data.stepFlow ? data.stepFlow : ProjectStatus.OPENING,
      serviceTitle: data.serviceTitle,
      serviceCity: data.serviceCity,
      serviceUF: data.serviceUF,
      createdAt: data.createdAt ? data.createdAt : new Date(),
      updatedAt: data.updatedAt ? data.updatedAt : new Date()
    };

    this.tasks.push(task);

    return task;
  }

  public async findByExternalId(id: string): Promise<Task | null> {
    const task = this.tasks.find((task) => task.externalId === id);

    if (!task) {
      return null;
    }

    const institution = await this.institutionsRepository.findById(task.institutionId);

    return Object.assign({ ...task }, { institution: institution });
  }

  async findByScopeId(scopeId: number): Promise<Task[]> {
    return this.tasks.filter((task) => task.scopeId === scopeId);
  }

  async update(taskId: string, data: IUpdateTaskDTO): Promise<Task> {
    const findIndex = this.tasks.findIndex((findTask) => findTask.idNav === taskId);

    if (findIndex < 0) return null;

    this.tasks[findIndex] = Object.assign(this.tasks[findIndex], data);

    return this.tasks[findIndex];
  }

  async findAll(): Promise<Task[]> {
    return this.tasks;
  }

  async findPossiblePendencies(): Promise<Task[]> {
    return this.tasks.filter((task) => task.status === TaskStatuses.IN_PROGRESS);
  }

  public async findByProjectIdAndFilters(
    _params: IFindByProjectIdAndFiltersDTO
  ): Promise<Partial<Task>[]> {
    throw new Error('Method not implemented.');
  }
}
