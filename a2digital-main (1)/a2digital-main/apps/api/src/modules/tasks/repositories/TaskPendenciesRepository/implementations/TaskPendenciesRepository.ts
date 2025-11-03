import { Inject, Injectable } from '@nestjs/common';
import type { CreatePendencyDTO, UpdatePendencyDTO } from 'src/modules/tasks/dtos';
import type { TaskPendency } from 'src/modules/tasks/entities/TaskPendency';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ITaskPendenciesRepository } from '../ITaskPendenciesRepository';

@Injectable()
export class TaskPendenciesRepository implements ITaskPendenciesRepository {
  constructor(
    @Inject(PrismaService)
    private repository: PrismaService
  ) {}

  public async create(data: CreatePendencyDTO): Promise<TaskPendency> {
    return this.repository.taskPendency.create({
      data: {
        title: data.title,
        issueAt: data.issueAt,
        task: {
          connect: {
            id: data.taskId
          }
        }
      }
    });
  }

  public async findByExternalId(externalId: string): Promise<TaskPendency | null> {
    return this.repository.taskPendency.findFirst({
      where: {
        OR: [{ externalBuild184Id: externalId }, { externalBuild87Id: externalId }]
      }
    });
  }

  public async findByTaskPendencyId(taskPendencyId: number): Promise<TaskPendency | null> {
    return this.repository.taskPendency.findUnique({
      where: {
        id: taskPendencyId
      },
      include: {
        task: {
          include: {
            scope: {
              include: {
                project: {
                  include: {
                    userProjects: {
                      include: {
                        user: true
                      }
                    },
                    companyDepartmentProjects: {
                      include: {
                        companyDepartment: {
                          include: {
                            userDepartments: {
                              include: {
                                user: true
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });
  }

  public async findByTaskId(taskId: number): Promise<TaskPendency[]> {
    return this.repository.taskPendency.findMany({ where: { taskId } });
  }

  public async findByTitle(title: string): Promise<TaskPendency[]> {
    return this.repository.taskPendency.findMany({
      where: {
        title: {
          contains: title,
          mode: 'insensitive'
        }
      }
    });
  }

  public async update(data: UpdatePendencyDTO): Promise<TaskPendency> {
    return this.repository.taskPendency.update({
      where: {
        id: data.id
      },
      data: {
        title: data.title
      }
    });
  }
}
