import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from 'database';
import type { ICreateTaskDTO, IUpdateTaskDTO } from 'src/modules/tasks/dtos';
import type { IFindByProjectIdAndFiltersDTO } from 'src/modules/tasks/dtos/IFindByProjectIdAndFilters.dto';
import type { Task } from 'src/modules/tasks/entities/Task';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ITaskRepository } from '../ITaskRepository';

@Injectable()
export class TaskRepository implements ITaskRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: ICreateTaskDTO): Promise<Task> {
    return this.repository.task.create({ data });
  }

  public async findByExternalId(externalId: string): Promise<Task | null> {
    return this.repository.task.findFirst({
      where: { externalId },
      include: { institution: true }
    });
  }

  public async findByScopeId(scopeId: number): Promise<Task[]> {
    return this.repository.task.findMany({
      where: {
        scopeId
      }
    });
  }

  public async update(taskId: string, data: IUpdateTaskDTO): Promise<Task> {
    return this.repository.task.update({ where: { idNav: taskId }, data });
  }

  public async findAll(): Promise<Task[]> {
    return this.repository.task.findMany();
  }

  public async findPossiblePendencies(): Promise<Task[]> {
    return this.repository.task.findMany({
      where: {
        status: {
          in: ['IN_PROGRESS']
        }
      }
    });
  }

  public async findByProjectIdAndFilters(params: IFindByProjectIdAndFiltersDTO) {
    const where: Prisma.TaskWhereInput = {};
    const { projectId = '', projectIds = [], endAt = '', startAt = '' } = params;

    if (endAt && startAt) {
      where.createdAt = { gte: startAt, lte: endAt };
    }

    return this.repository.task.findMany({
      where: {
        ...where,
        scope: { project: projectId ? { id: projectId } : { id: { in: projectIds } } }
      },
      select: { status: true, serviceUF: true, serviceCity: true }
    });
  }
}
