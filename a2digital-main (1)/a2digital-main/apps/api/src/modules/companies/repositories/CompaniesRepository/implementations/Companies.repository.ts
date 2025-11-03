import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { LogEvents, Prisma, ProjectStatus, Roles, TaskStatuses, UserTypes } from 'database';
import type { ICreateCompanyDTO, IUpdateCompanyDTO } from 'src/modules/companies/dtos';
import type { IFindAllCompanyWithLogsDTO } from 'src/modules/companies/dtos/IFindAllCompanyWithLogsDTO';
import type { IFindAllWithProjectsDTO } from 'src/modules/companies/dtos/IFindAllWithProjects.dto';
import type { IFindAllCompanyDTO } from 'src/modules/companies/dtos/IIFindAllCompany.dto';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICompaniesRepository } from '../ICompanies.repository';

@Injectable()
export class CompaniesRepository implements ICompaniesRepository {
  constructor(@Inject(PrismaService) private repository: PrismaService) {}

  public async create(data: ICreateCompanyDTO): Promise<Company> {
    return this.repository.company.create({ data });
  }

  public async findAll(params: IFindAllCompanyDTO): Promise<Partial<Company>[]> {
    const { companyIds = [] } = params;
    const where: Prisma.CompanyWhereInput = {};

    if (companyIds.length) {
      where.idNav = { in: companyIds };
    } else if (params?.user?.type === UserTypes.CUSTOMER) {
      const user = await this.repository.user.findUniqueOrThrow({
        where: { idNav: params.user.idNav },
        select: { id: true, companyId: true, role: true }
      });

      if (user.role === Roles.ADMIN) {
        where.OR = [
          { projects: { some: { companyId: user.companyId } } },
          { projects: { some: { userProjects: { some: { userId: user.id } } } } }
        ];
      } else {
        where.projects = { some: { userProjects: { some: { userId: user.id } } } };
      }
    }

    return this.repository.company.findMany({ where, select: params.select });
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

  public async findByIdNav(idNav: string): Promise<Company | null> {
    return this.repository.company.findUnique({
      where: { idNav }
    });
  }

  public async findByCompanyIdNavWithProjectsAndUsersCount(idNav: string): Promise<Company | null> {
    return this.repository.company.findUnique({
      where: { idNav },
      include: { _count: { select: { users: true, projects: true } } }
    });
  }

  public async findByIdNavWithLogs(idNav: string): Promise<Company | null> {
    return this.repository.company.findUnique({
      where: { idNav },
      include: { logs: { where: { event: LogEvents.LOGIN } } }
    });
  }

  public async findByName(name: string): Promise<Company | null> {
    return this.repository.company.findFirst({
      where: { name }
    });
  }

  public async findByTerm(term: string): Promise<Company[]> {
    return this.repository.company.findMany({
      where: {
        OR: [
          {
            name: {
              contains: term,
              mode: 'insensitive'
            }
          },
          {
            document: {
              contains: term,
              mode: 'insensitive'
            }
          }
        ]
      }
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

  public async findByUserId(userId: string): Promise<Company | null> {
    return this.repository.company.findFirst({
      where: {
        users: {
          some: {
            idNav: userId
          }
        }
      }
    });
  }

  public async getTopCompaniesAndOrders() {
    const result = await this.repository.company.findMany({
      select: {
        id: true,
        name: true,
        _count: { select: { projects: true } },
        projects: { select: { status: true } }
      },
      orderBy: { projects: { _count: 'desc' } },
      take: 1
    });

    if (result.length === 0) {
      return null;
    }

    const ongoingProjects = result[0].projects.filter(
      (project) =>
        project.status === ProjectStatus.OPENING || project.status === ProjectStatus.ELABORATION
    ).length;

    const completedProjects = result[0].projects.filter(
      (project) => project.status === ProjectStatus.CONCLUSION
    ).length;

    return {
      ongoingProjects,
      id: result[0].id,
      completedProjects,
      companyName: result[0].name,
      totalProjects: result[0]._count.projects
    };
  }

  public async findAllCompanyWithLogs(
    data: IFindAllCompanyWithLogsDTO
  ): Promise<{ companies: Company[]; count: number }> {
    const { per = '15', page = '20', q } = data;
    const skip = (Number(page) - 1) * Number(per);

    let where: Record<string, unknown> = {
      name: { not: 'PRTE - Tecnologia e Soluções' },
      logs: {
        some: {
          event: LogEvents.LOGIN
        }
      }
    };

    if (q) {
      where = {
        ...where,
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { document: { contains: q, mode: 'insensitive' } }
        ]
      };
    }

    const count = await this.repository.company.count({ where });

    const companies = await this.repository.company.findMany({
      where,
      include: {
        logs: {
          where: {
            event: LogEvents.LOGIN
          },
          orderBy: { createdAt: 'desc' },
          take: 1
        },
        _count: {
          select: {
            logs: {
              where: {
                event: LogEvents.LOGIN
              }
            },
            users: true,
            projects: true
          }
        }
      },
      take: Number(per),
      skip: Number(skip)
    });

    return { companies, count };
  }

  public async getCompaniesIntegrationCount(): Promise<number> {
    return this.repository.company.count({ where: { netofficeIntegration: true } });
  }

  private async findAllWithProjectsQueryRow(filters: IFindAllWithProjectsDTO) {
    const conditions = [];
    const joinConditions = [];
    const { projectEndAt = '', projectStartAt = '' } = filters;
    const { order = { direction: 'desc', field: 'tasks.updated_at' } } = filters;
    const { paymentMethodIds = [], projectIds = [], squadIds = [], protocolIds = [] } = filters;
    const { cities = [], scopeIds = [], states = [], companyIds = [], companyId = '' } = filters;
    const { per = 15, userId, page = 1, taskIds = [], status = [] } = filters;

    const user = await this.repository.user.findUnique({
      where: { idNav: userId },
      select: { id: true, role: true, companyId: true, type: true }
    });

    if (!user) throw new NotFoundException(`User with id = ${userId} not found`);

    if (user.type === UserTypes.CUSTOMER) {
      if (user.role === Roles.ADMIN) {
        conditions.push(Prisma.sql`
          (EXISTS (SELECT 1 FROM user_projects up WHERE up.project_id = projects.id AND up.user_id = ${user.id}) OR projects.company_id IN (${user.companyId}))
        `);
      } else {
        conditions.push(Prisma.sql`
          (EXISTS (SELECT 1 FROM user_projects up WHERE up.project_id = projects.id AND up.user_id = ${user.id}))
        `);
      }
    } else if (companyId) {
      conditions.push(
        Prisma.sql`(EXISTS (SELECT 1 FROM companies c WHERE c.id = projects.company_id AND c.id_nav = ${companyId}))`
      );
    }

    if (cities.length) {
      conditions.push(Prisma.sql`tasks.service_city IN (${Prisma.join(cities)})`);
    }

    if (states.length) {
      conditions.push(Prisma.sql`tasks.service_uf IN (${Prisma.join(states)})`);
    }

    if (scopeIds.length) {
      conditions.push(Prisma.sql`scopes.id_nav IN (${Prisma.join(scopeIds)})`);
    }

    if (taskIds.length) {
      conditions.push(Prisma.sql`tasks.id_nav IN (${Prisma.join(taskIds)})`);
    }

    if (squadIds.length) {
      conditions.push(
        Prisma.sql`EXISTS (SELECT 1 FROM squads WHERE squads.id = projects.squad_id AND squads.id_nav IN (${Prisma.join(squadIds)}))`
      );
    }

    if (protocolIds.length) {
      conditions.push(
        Prisma.sql`EXISTS (SELECT 1 FROM task_pendencies AS tp JOIN protocols AS ps ON ps.id = tp.protocol_id WHERE tasks.id = tp.task_id AND ps.id_nav IN (${Prisma.join(protocolIds)}))`
      );
    }

    if (paymentMethodIds.length) {
      conditions.push(
        Prisma.sql`EXISTS (SELECT 1 FROM payment_methods AS pm WHERE projects.payment_method_id = pm.id AND  pm.id_nav IN (${Prisma.join(paymentMethodIds)}))`
      );
    }

    if (projectIds.length) {
      conditions.push(Prisma.sql`projects.id_nav IN (${Prisma.join(projectIds)})`);
    }

    if (companyIds.length) {
      conditions.push(Prisma.sql`companies.id_nav IN (${Prisma.join(companyIds)})`);
    }

    if (order.field.includes('billings.pending_billing')) {
      joinConditions.push(Prisma.sql`LEFT JOIN billings ON billings.id = tasks.billing_id`);
    }

    if (status.length) {
      conditions.push(Prisma.sql`tasks.status::text IN (${Prisma.join(status)})`);
    }

    if (projectStartAt && projectEndAt) {
      conditions.push(
        Prisma.sql`projects.created_at BETWEEN ${new Date(projectStartAt)} AND ${new Date(projectEndAt)}`
      );
    }

    const direction = order.direction === 'asc' ? Prisma.sql`ASC` : Prisma.sql`DESC`;
    const fieldMap: Record<string, any> = {
      'tasks.updated_at': Prisma.raw('tasks.updated_at'),
      'companies.name': Prisma.raw('companies.name'),
      'projects.title': Prisma.raw('projects.title')
    };
    const orderBy = fieldMap[order.field] ?? Prisma.raw('tasks.updated_at');
    const queryOrderBY = order.field.includes('billings.pending_billing')
      ? Prisma.sql`COALESCE(SUM(billings.pending_billing), 0) AS last_field`
      : Prisma.sql`MAX(${orderBy}) AS last_field`;

    const where = conditions.length
      ? Prisma.sql`WHERE ${Prisma.join(conditions, ' AND ')}`
      : Prisma.empty;
    const join = joinConditions.length ? Prisma.join(joinConditions) : Prisma.empty;

    const rows = await this.repository.$queryRaw<
      { company_id: number; project_ids: number[]; scope_ids: number[]; task_ids: number[] }[]
    >`
      SELECT 
        companies.id AS company_id,
        ARRAY_AGG(DISTINCT projects.id) AS project_ids,
        ARRAY_AGG(DISTINCT scopes.id) AS scope_ids,
        ARRAY_AGG(DISTINCT tasks.id) AS task_ids,
        ${queryOrderBY}
      FROM companies
      JOIN projects ON projects.company_id = companies.id
      JOIN scopes ON scopes.project_id = projects.id
      JOIN tasks ON tasks.scope_id = scopes.id ${join} ${where}
      GROUP BY companies.id
      ORDER BY last_field ${direction}
      LIMIT ${per}
      OFFSET ${per * (page - 1)}
    `;

    const total = await this.repository.$queryRaw<
      { total_companies: number; total_projects: number }[]
    >`
      SELECT 
        COUNT(DISTINCT companies.id)::INTEGER AS total_companies,
        COUNT(DISTINCT projects.id)::INTEGER AS total_projects
      FROM companies
      JOIN projects ON projects.company_id = companies.id
      JOIN scopes ON scopes.project_id = projects.id
      JOIN tasks ON tasks.scope_id = scopes.id ${where}
    `;

    return {
      totalProjects: total[0].total_projects,
      totalCompanies: total[0].total_companies,
      companyIds: rows.map((row) => row.company_id),
      projectIds: rows.flatMap((row) => row.project_ids),
      scopeIds: rows.flatMap((row) => row.scope_ids),
      taskIds: rows.flatMap((row) => row.task_ids)
    };
  }

  public async findAllWithProjects(filters: IFindAllWithProjectsDTO): Promise<any> {
    const rows = await this.findAllWithProjectsQueryRow(filters);

    const companies = await this.repository.company.findMany({
      where: { id: { in: rows.companyIds } },
      select: {
        id: true,
        idNav: true,
        name: true,
        projects: {
          where: { id: { in: rows.projectIds } },
          select: {
            id: true,
            idNav: true,
            title: true,
            status: true,
            comercialTicketNumber: true,
            paymentMethod: { select: { title: true } },
            projectCommercials: {
              take: 1,
              orderBy: { createdAt: 'desc' },
              select: { dealQuote: { select: { externalId: true, documentUrl: true } } }
            },
            squad: { select: { name: true, leader: true } },
            scopes: {
              where: { id: { in: rows.scopeIds } },
              select: {
                id: true,
                idNav: true,
                title: true,
                tasks: {
                  where: { id: { in: rows.taskIds } },
                  select: {
                    id: true,
                    idNav: true,
                    title: true,
                    status: true,
                    serviceCity: true,
                    serviceUF: true,
                    billing: { select: { pendingBilling: true } },
                    taskPendencies: {
                      take: 1,
                      orderBy: { createdAt: 'desc' },
                      select: { title: true, protocol: { select: { code: true } } }
                    },
                    updatedAt: true
                  }
                }
              }
            },
            createdAt: true
          }
        }
      }
    });

    const formatted = rows.companyIds
      .map((companyId) => {
        const company = companies.find((c) => c.id === companyId);
        if (!company) return null;

        return {
          ...company,
          projects: rows.projectIds
            .map((projectId) => company.projects.find((p) => p.id === projectId))
            .filter(Boolean)
            .map((project) => ({
              ...project,
              scopes: rows.scopeIds
                .map((scopeId) => project.scopes.find((s) => s.id === scopeId))
                .filter(Boolean)
                .map((scope) => ({
                  ...scope,
                  tasks: rows.taskIds
                    .map((taskId) => scope.tasks.find((t) => t.id === taskId))
                    .filter(Boolean)
                }))
            }))
        };
      })
      .filter(Boolean);

    return {
      companies: formatted,
      totalCompanies: rows.totalCompanies,
      totalProjects: rows.totalProjects
    };
  }
}
