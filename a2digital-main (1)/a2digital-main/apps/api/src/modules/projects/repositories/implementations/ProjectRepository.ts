import { Inject, Injectable } from '@nestjs/common';
import { LogEvents, type Prisma, Roles, type User, UserTypes } from 'database';
import { endOfDay, startOfDay } from 'date-fns';
import type { IFindProjectByIdResponse } from 'src/modules/projects/dtos/FindProjectById.dto';
import type { ICreateProjectDTO } from 'src/modules/projects/dtos/ICreateProjectDTO';
import type { ICreateUserProjectDTO } from 'src/modules/projects/dtos/ICreateUserProject.dto';
import type { IUpdateProjectDTO } from 'src/modules/projects/dtos/IUpdateProject.dto';
import type {
  IListProjectResponse,
  ListProjectByIdFilters
} from 'src/modules/projects/dtos/ListProjectFilters.dto';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatusFilter } from 'src/modules/projects/enums/ProjectStatus.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { IFindAllProjectWithLogsDTO } from '../../dtos/IFindAllProjectWithLogsDTO';
import type { IFindAllProjectsDTO } from '../../dtos/IIFindAllProjects.dto';
import type { TotalOrdersAndTasksByCurrentAndPreviousMonthResponseDTO } from '../../dtos/ITotalOrdersAndTasksByCurrentAndPreviousMonthResponse.dto';
import type { IProjectRepository } from '../IProjectRepository';

@Injectable()
export class ProjectRepository implements IProjectRepository {
  constructor(
    @Inject(PrismaService)
    private repository: PrismaService
  ) {}

  public async findManyByIds(projectIdNavs: string[]): Promise<Project[]> {
    return this.repository.project.findMany({
      where: { idNav: { in: projectIdNavs } }
    });
  }

  public async findAll(
    filters: IFindAllProjectsDTO,
    select?: Record<string, any>
  ): Promise<Partial<Project>[]> {
    const where: Record<string, any> = { AND: [] };
    const { page = 1, per = 15, projectIds = [], companyId = '' } = filters;

    if (projectIds.length) {
      where.AND.push({ idNav: { in: projectIds } });
    } else if (filters?.user?.type === UserTypes.CUSTOMER) {
      const user = await this.repository.user.findUniqueOrThrow({
        where: { idNav: filters.user.idNav },
        select: { id: true, companyId: true, role: true }
      });

      if (user.role === Roles.ADMIN) {
        where.AND.push({
          OR: [{ companyId: user.companyId }, { userProjects: { some: { userId: user.id } } }]
        });
      } else {
        where.AND.push({ userProjects: { some: { userId: user.id } } });
      }
    }

    if (companyId) {
      where.AND.push({ company: { idNav: companyId } });
    }

    return this.repository.project.findMany({
      where,
      take: per,
      select: select,
      skip: (page - 1) * per
    });
  }

  public async findAllWithComercialTicketNumber(): Promise<Project[]> {
    return this.repository.project.findMany();
  }

  public async findAllWithFilters(filters: ListProjectByIdFilters): Promise<{
    totalCount: number;
    data: IListProjectResponse[];
  }> {
    const skip = filters.per * (filters.page - 1);

    const userCustomerFilter: Prisma.ProjectWhereInput = filters.userCustomerFilters
      ? {
          company: {
            id: filters.userCustomerFilters?.companyId
          }
        }
      : {};

    const findByUserIdFilter: Prisma.ProjectWhereInput = filters.userA2Filters?.userId
      ? {
          userProjects: {
            some: {
              userId: filters.userA2Filters?.userId
            }
          }
        }
      : {};

    const findByCompanyId: Prisma.ProjectWhereInput = filters.userA2Filters?.companyId
      ? {
          company: {
            id: filters.userA2Filters?.companyId
          }
        }
      : {};

    const userA2Filter = filters.userA2Filters
      ? {
          ...findByUserIdFilter,
          ...findByCompanyId
        }
      : {};

    const searchFilter: Prisma.ProjectWhereInput = filters.search
      ? {
          OR: [
            {
              comercialTicketNumber: {
                contains: filters.search
              }
            },
            {
              title: {
                contains: filters.search,
                mode: 'insensitive'
              }
            },
            {
              company: {
                name: {
                  contains: filters.search,
                  mode: 'insensitive'
                }
              }
            },
            EProjectStatusFilter[filters.search]
              ? { status: { equals: EProjectStatusFilter[filters.search] } }
              : {},
            {
              scopes: {
                some: {
                  title: {
                    contains: filters.search,
                    mode: 'insensitive'
                  }
                }
              }
            },
            {
              scopes: {
                some: {
                  tasks: {
                    some: {
                      description: {
                        contains: filters.search,
                        mode: 'insensitive'
                      }
                    }
                  }
                }
              }
            },
            {
              scopes: {
                some: {
                  tasks: {
                    some: {
                      operationalTicket: {
                        contains: filters.search,
                        mode: 'insensitive'
                      }
                    }
                  }
                }
              }
            },
            {
              scopes: {
                some: {
                  tasks: {
                    some: {
                      taskPendencies: {
                        some: {
                          title: {
                            contains: filters.search,
                            mode: 'insensitive'
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            {
              scopes: {
                some: {
                  tasks: {
                    some: {
                      taskDocuments: {
                        some: {
                          title: {
                            contains: filters.search,
                            mode: 'insensitive'
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          ]
        }
      : {};

    const titleFilter: Prisma.ProjectWhereInput = filters.title
      ? {
          OR: [
            {
              title: {
                contains: filters.title,
                mode: 'insensitive'
              }
            },
            {
              scopes: {
                some: {
                  title: {
                    contains: filters.title,
                    mode: 'insensitive'
                  }
                }
              }
            }
          ]
        }
      : {};

    let dateFilter: Prisma.ProjectWhereInput = {};

    if (filters.date) {
      dateFilter = {
        createdAt: {
          gte: startOfDay(filters.date),
          lte: endOfDay(filters.date)
        }
      };
    }

    const query: Prisma.ProjectFindManyArgs = {
      skip,
      take: filters.per,
      orderBy: { createdAt: 'desc' },
      where: {
        ...searchFilter,
        ...userCustomerFilter,
        ...userA2Filter,
        ...titleFilter,
        ...dateFilter
      },
      include: {
        scopes: {
          orderBy: { externalId: 'asc' },
          select: {
            tasks: {
              select: {
                status: true,
                taskPendencies: true,
                taskDocuments: { select: { document: true } }
              }
            }
          }
        },
        company: true
      }
    };

    const [projects, count] = await this.repository.$transaction([
      this.repository.project.findMany(query),
      this.repository.project.count({ where: query.where })
    ]);

    return { totalCount: count, data: projects };
  }

  public async findByIdAndUserId(
    projectId: string,
    user?: Partial<User>
  ): Promise<IFindProjectByIdResponse | null> {
    const where: Record<string, any> = { AND: [{ idNav: projectId }] };

    if (user.type === UserTypes.CUSTOMER) {
      if (user.role === Roles.ADMIN) {
        where.AND.push({
          OR: [
            { company: { users: { some: { idNav: user.idNav } } } },
            { userProjects: { some: { user: { idNav: user.idNav } } } }
          ]
        });
      } else {
        where.AND.push({ userProjects: { some: { user: { idNav: user.idNav } } } });
      }
    }

    const project = await this.repository.project.findFirst({
      where: where,
      include: {
        company: { select: { idNav: true, name: true } },
        projectCommercials: {
          select: {
            idNav: true,
            owner: { select: { name: true, email: true } },
            dealQuote: {
              select: { externalId: true, totalValue: true, approvedAt: true, documentUrl: true }
            }
          }
        },
        scopes: {
          select: {
            idNav: true,
            title: true,
            tasks: {
              include: {
                taskDocuments: { include: { document: { select: { idNav: true, url: true } } } },
                taskPendencies: {
                  select: {
                    idNav: true,
                    title: true,
                    issueAt: true,
                    status: true,
                    createdAt: true,
                    protocol: { select: { code: true } }
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!project) return null;

    return project;
  }

  public async findByIdNav(idNav: string): Promise<Project> {
    return this.repository.project.findUnique({ where: { idNav } });
  }

  public async findByIdNavWithCompany(idNav: string): Promise<Project> {
    return this.repository.project.findFirst({
      where: { idNav },
      include: { company: true }
    });
  }
  public async findById(id: number): Promise<Project> {
    return this.repository.project.findUnique({
      where: {
        id
      }
    });
  }

  public async findByCompanyId(companyId: number): Promise<Project[]> {
    return this.repository.project.findMany({
      where: {
        companyId
      }
    });
  }

  public async create(data: ICreateProjectDTO): Promise<Project> {
    return this.repository.project.create({ data });
  }

  public async createMany(data: ICreateProjectDTO[]): Promise<void> {
    await this.repository.project.createMany({ data, skipDuplicates: true });
  }

  public async listAllProjectsExternalId(ids: string[]): Promise<Project[]> {
    return this.repository.project.findMany({
      where: { externalId: { in: ids } },
      include: { company: true }
    });
  }

  public async findByExternalId(externalId: string): Promise<Project | null> {
    return this.repository.project.findFirst({
      where: { externalId },
      include: { company: true }
    });
  }

  public async update(projectId: string, data: IUpdateProjectDTO): Promise<Project> {
    return this.repository.project.update({
      where: {
        idNav: projectId
      },
      data
    });
  }

  public async associateUserWithProject(data: ICreateUserProjectDTO[]): Promise<void> {
    await this.repository.userProject.createMany({ data });
  }

  public async findAllBySearch({
    title,
    user
  }: { title: string; user: User }): Promise<IListProjectResponse[]> {
    const userRoleFilter: Prisma.ProjectWhereInput =
      user.role === Roles.ADMIN
        ? {}
        : {
            userProjects: {
              some: {
                user: {
                  id: user.id
                }
              }
            }
          };

    const userTypeFilter: Prisma.ProjectWhereInput =
      user.type === 'CUSTOMER'
        ? {
            company: {
              users: {
                some: {
                  id: user.id
                }
              }
            },
            ...userRoleFilter
          }
        : {};

    return this.repository.project.findMany({
      where: {
        ...userTypeFilter,
        OR: [
          {
            title: {
              contains: title,
              mode: 'insensitive'
            }
          },
          {
            scopes: {
              some: {
                title: {
                  contains: title,
                  mode: 'insensitive'
                }
              }
            }
          }
        ]
      },
      include: {
        scopes: {
          include: {
            tasks: true
          }
        }
      }
    });
  }

  public async findByCompanyIdCount(companyId: number): Promise<number> {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() + 0, 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 0 + 1, 0);

    return this.repository.project.count({
      where: { companyId, createdAt: { gte: start, lte: end } }
    });
  }

  public async getTopCompaniesAndOrders(): Promise<object> {
    const _companyWithMostProjects = await this.repository.company.findFirst({
      orderBy: { projects: { _count: 'desc' } },
      include: { projects: true }
    });

    return {};
  }

  public async getCountProjectsByIntegrationCompany(status: boolean): Promise<number> {
    return this.repository.project.count({
      where: { company: { netofficeIntegration: status } }
    });
  }

  public async findAllProjectWithLogs(
    data: IFindAllProjectWithLogsDTO
  ): Promise<{ projects: Project[]; count: number }> {
    const per = Number(data.per ?? '15');
    const page = Number(data.page ?? '1');
    const skip = (page - 1) * per;

    const baseWhere: Record<string, unknown> = {
      company: { name: { not: 'PRTE - Tecnologia e Soluções' } },
      logs: {
        some: {
          event: LogEvents.PROJECT_VIEW
        }
      }
    };

    const { q } = data;

    const searchWhere: Record<string, unknown> = q
      ? {
          OR: [
            { title: { contains: q, mode: 'insensitive' } },
            {
              company: {
                name: { contains: q, mode: 'insensitive' }
              }
            }
          ]
        }
      : {};

    const where = {
      ...baseWhere,
      ...searchWhere
    };

    const projects = await this.repository.project.findMany({
      where,
      include: {
        company: true,
        _count: {
          select: { logs: { where: { event: 'PROJECT_VIEW' } } }
        },
        logs: {
          where: {
            event: 'PROJECT_VIEW'
          },
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { createdAt: 'desc' },
      take: per,
      skip
    });

    const count = await this.repository.project.count({ where });

    return { projects, count };
  }

  public async getTotalOrdersAndTasksByCurrentAndPreviousMonth(): Promise<TotalOrdersAndTasksByCurrentAndPreviousMonthResponseDTO | null> {
    const currentMonthRange = this.getDateRange(0);
    const previousMonthRange = this.getDateRange(-1);

    const [currentMonth, previousMonth, projects] = await Promise.all([
      this.repository.project.count({
        where: {
          company: { name: { not: 'PRTE - Tecnologia e Soluções' } },
          createdAt: {
            gte: currentMonthRange.start,
            lte: currentMonthRange.end
          }
        }
      }),
      this.repository.project.count({
        where: {
          company: { name: { not: 'PRTE - Tecnologia e Soluções' } },
          createdAt: {
            gte: previousMonthRange.start,
            lte: previousMonthRange.end
          }
        }
      }),
      this.repository.project.findMany({
        where: {
          company: { name: { not: 'PRTE - Tecnologia e Soluções' } },
          createdAt: {
            gte: currentMonthRange.start,
            lte: currentMonthRange.end
          }
        },
        include: { scopes: true }
      })
    ]);

    const currentMonthTotalTask = projects.reduce((acc, project) => acc + project.scopes.length, 0);

    return { currentMonth, previousMonth, currentMonthTotalTask };
  }

  private getDateRange(monthOffset = 0): { start: Date; end: Date } {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const end = new Date(now.getFullYear(), now.getMonth() + monthOffset + 1, 0);

    return { start, end };
  }
}
