import { Inject, Injectable } from '@nestjs/common';
import { type Prisma, Roles, UserTypes } from 'database';
import type { DashboardCustomerTaskDTO } from 'src/modules/dashboard/dtos/DashboardCustomer.dto';
import type { ICreateTaskDTO, IUpdateTaskDTO } from 'src/modules/tasks/dtos';
import type { IFindAllTasksByFiltersDTO } from 'src/modules/tasks/dtos/IFindAllTasksByFilters.dto';
import type { IFindByProjectIdAndFiltersDTO } from 'src/modules/tasks/dtos/IFindByProjectIdAndFilters.dto';
import type { Task } from 'src/modules/tasks/entities/Task';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ITaskRepository } from '../ITaskRepository';

@Injectable()
export class TaskRepository implements ITaskRepository {
  constructor(@Inject(PrismaService) private repository: PrismaService) {}

  public async create(data: ICreateTaskDTO): Promise<Task> {
    return this.repository.task.create({ data });
  }

  public async findByIdNav(idNav: string): Promise<Task | null> {
    return this.repository.task.findFirst({ where: { idNav }, include: { assignedUser: true } });
  }

  public async findById(id: number): Promise<Task | null> {
    return this.repository.task.findUnique({ where: { id } });
  }

  public async findByExternalId(externalId: string): Promise<Task | null> {
    return this.repository.task.findFirst({ where: { externalId } });
  }

  public async findByScopeId(scopeId: number): Promise<Task[]> {
    return this.repository.task.findMany({ where: { scopeId } });
  }

  public async findAll(): Promise<Task[]> {
    return this.repository.task.findMany();
  }

  public async update(taskId: string, data: IUpdateTaskDTO): Promise<Task> {
    return this.repository.task.update({ where: { idNav: taskId }, data });
  }

  public async findAllByCompanyIdAndUserId(companyId: string): Promise<DashboardCustomerTaskDTO[]> {
    return this.repository.task.findMany({
      where: { scope: { project: { company: { idNav: companyId } } } },
      include: { institution: true }
    });
  }

  public async findBySearch(search: string): Promise<Task[]> {
    return this.repository.task.findMany({
      where: { OR: [{ description: search }, { operationalTicket: search }] }
    });
  }

  public async findAllByFilters(params: IFindAllTasksByFiltersDTO): Promise<Task[]> {
    const where: Prisma.TaskWhereInput = {};
    const { page = 1, per = 15, taskIds = [] } = params;

    if (taskIds.length) {
      where.idNav = { in: taskIds };
    } else if (params?.user.type === UserTypes.CUSTOMER) {
      const user = await this.repository.user.findUniqueOrThrow({
        where: { idNav: params?.user.idNav },
        select: { id: true, role: true, companyId: true }
      });

      if (user.role === Roles.ADMIN) {
        where.scope = {
          project: {
            OR: [{ companyId: user.companyId }, { userProjects: { some: { userId: user.id } } }]
          }
        };
      } else {
        where.scope = { project: { userProjects: { some: { userId: user.id } } } };
      }
    }

    return this.repository.task.findMany({
      take: per,
      where: where,
      skip: (page - 1) * per,
      orderBy: { title: 'asc' }
    });
  }

  public async findByProjectIdAndFilters(params: IFindByProjectIdAndFiltersDTO) {
    const where: Prisma.TaskWhereInput = {};
    const { projectId = '', projectIds = [] } = params;
    const { serviceUF = '', endAt = '', startAt = '' } = params;

    if (serviceUF) {
      where.serviceUF = serviceUF;
    }

    if (endAt && startAt) {
      where.createdAt = { gte: startAt, lte: endAt };
    }

    return this.repository.task.findMany({
      where: {
        ...where,
        scope: { project: projectId ? { id: projectId } : { idNav: { in: projectIds } } }
      },
      select: { status: true, serviceUF: true, serviceCity: true }
    });
  }
}
