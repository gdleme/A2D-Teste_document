import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from 'database';
import type { ICreateCompanyDTO, IUpdateCompanyDTO } from 'src/modules/companies/dtos';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Report } from 'src/modules/reports/entities/Report.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICompaniesRepository } from '../ICompanies.repository';

@Injectable()
export class CompaniesRepository implements ICompaniesRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: ICreateCompanyDTO): Promise<Company> {
    return this.repository.company.upsert({
      where: { externalId: data.externalId },
      update: data,
      create: data
    });
  }

  public async findAll(): Promise<Pick<Company, 'idNav' | 'name' | 'externalId'>[] | []> {
    return this.repository.company.findMany({
      select: {
        idNav: true,
        name: true,
        externalId: true
      }
    });
  }

  public async findByNetofficeIntegration(
    netofficeIntegration: boolean
  ): Promise<Pick<Company, 'idNav' | 'name' | 'externalId'>[] | []> {
    return this.repository.company.findMany({
      select: {
        idNav: true,
        name: true,
        externalId: true
      },
      where: { netofficeIntegration: netofficeIntegration }
    });
  }

  public async findByExternalId(externalId: string): Promise<Company | null> {
    return this.repository.company.findFirst({
      where: { externalId }
    });
  }

  public async findById(id: number): Promise<Company | null> {
    return this.repository.company.findUnique({
      where: { id }
    });
  }

  public async findByDocument(document: string): Promise<Company | null> {
    return this.repository.company.findFirst({
      where: { document }
    });
  }

  public async update(companyId: string, data: IUpdateCompanyDTO): Promise<Company> {
    return this.repository.company.update({
      where: { idNav: companyId },
      data
    });
  }

  public async findAllWithProjects(filters: Report['filters']): Promise<Array<Partial<Company>>> {
    const { scopeIds = [], taskIds = [], states = [], status = [] } = filters;
    const { companyIds = [], projectIds = [], cities = [], paymentMethodIds = [] } = filters;
    const { protocolIds = [], squadIds = [], projectStartAt = null, projectEndAt = null } = filters;

    const whereTask: Prisma.TaskWhereInput = {};
    const whereScope: Prisma.ScopeWhereInput = {};
    const whereProject: Prisma.ProjectWhereInput = {};
    const whereTaskPendency: Prisma.TaskPendencyWhereInput = {};
    const whereCompany: Prisma.CompanyWhereInput = { idNav: { in: companyIds } };

    if (projectIds.length) {
      whereProject.idNav = { in: projectIds };
    }

    if (projectStartAt && projectEndAt) {
      whereProject.createdAt = { gte: new Date(projectStartAt), lte: new Date(projectEndAt) };
    }

    if (scopeIds.length) {
      whereTask.idNav = { in: scopeIds };
      whereProject.scopes = { some: { idNav: { in: scopeIds } } };
    }

    if (taskIds.length) {
      whereScope.idNav = { in: taskIds };
      whereProject.scopes = { some: { tasks: { some: { idNav: { in: taskIds } } } } };
    }

    if (states.length) {
      whereTask.serviceUF = { in: states };
      whereScope.tasks = { some: { serviceUF: { in: states } } };
      whereProject.scopes = { some: { tasks: { some: { serviceUF: { in: states } } } } };
    }

    if (status.length) {
      whereTask.status = { in: status };
      whereScope.tasks = { some: { status: { in: status } } };
      whereProject.scopes = { some: { tasks: { some: { status: { in: status } } } } };
    }

    if (cities.length) {
      whereTask.serviceCity = { in: cities };
      whereScope.tasks = { some: { serviceCity: { in: cities } } };
      whereProject.scopes = { some: { tasks: { some: { serviceCity: { in: cities } } } } };
    }

    if (protocolIds.length) {
      whereTaskPendency.protocol.idNav = { in: protocolIds };
      whereTask.taskPendencies = { some: { protocol: { idNav: { in: protocolIds } } } };
      whereScope.tasks = {
        some: { taskPendencies: { some: { protocol: { idNav: { in: protocolIds } } } } }
      };
      whereProject.scopes = {
        some: {
          tasks: {
            some: { taskPendencies: { some: { protocol: { idNav: { in: protocolIds } } } } }
          }
        }
      };
    }

    return this.repository.company.findMany({
      where: whereCompany,
      select: {
        id: true,
        name: true,
        projects: {
          where: whereProject,
          select: {
            id: true,
            title: true,
            status: true,
            createdAt: true,
            comercialTicketNumber: true,
            projectCommercials: {
              take: 1,
              orderBy: { createdAt: 'desc' },
              select: {
                owner: { select: { name: true, email: true } },
                dealQuote: {
                  select: {
                    externalId: true,
                    totalValue: true,
                    documentUrl: true,
                    approvedAt: true
                  }
                }
              }
            },
            squad: {
              select: { name: true, leader: true },
              where: { idNav: { in: squadIds.length > 0 ? squadIds : undefined } }
            },
            paymentMethod: {
              select: { title: true },
              where: { idNav: { in: paymentMethodIds.length > 0 ? paymentMethodIds : undefined } }
            },
            scopes: {
              where: whereScope,
              select: {
                title: true,
                tasks: {
                  where: whereTask,
                  select: {
                    title: true,
                    status: true,
                    serviceUF: true,
                    serviceCity: true,
                    taskDocuments: {
                      select: { document: { select: { url: true } }, title: true }
                    },
                    taskPendencies: {
                      where: whereTaskPendency,
                      orderBy: { createdAt: 'desc' },
                      select: {
                        title: true,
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
        }
      }
    });
  }
}
