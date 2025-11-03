/* eslint-disable camelcase */
import { Inject, Injectable } from '@nestjs/common';
import { type Log, LogEvents, Prisma, type UserTypes } from 'database';
import {
  type CompanyLogCountsResponseDTO,
  type CompanyLoginEventCountResponseDTO,
  type CompanyTopDayByAccessCountResponseDTO,
  type CompanyTopDayByOrderCountResponseDTO,
  type CompanyTopMonthByAccessCountResponseDTO,
  type CompanyTopMonthByOrderCountResponseDTO,
  type FindByIdCompanyLoginEventDTO,
  type FindByIdCompanyProjectViewEventDTO,
  type FindByIdCompanyProjectViewEventResponseDTO,
  FindByProjectIdWithEventCountResponseDTO,
  type FindLogsByUserIdByFiltersDTO,
  type GetCompanyLogCountsByPeriodDTO,
  type GetLogCountsByPeriodDTO,
  type GetProjectLogCountsByPeriodDTO,
  type GetUserAccessDataByProjectIdDTO,
  GetUserAccessDataByProjectIdResponseDTO,
  type LogCountsResponseDTO,
  type LoginEventCountResponseDTO,
  type ProjectDayMonthByProjectViewCountResponseDTO,
  type ProjectLogCountsResponseDTO,
  type ProjectTopMonthByProjectViewCountResponseDTO,
  type ProjectTopMonthByProjectViewResponseDTO,
  type ProjectViewEventCountResponseDTO,
  type TopCompanyByLoginEventCountResponseDTO,
  type TopDayByAccessCountResponseDTO,
  type TopDayByOrderCountResponseDTO,
  type TopMonthByAccessCountResponseDTO,
  type TopMonthByOrderCountResponseDTO,
  type TopUserByLoginCountForMonthResponseDTO
} from 'src/modules/reports-access/dtos/ReportsAccess.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ILogsRepository } from '../ILogs.repository';

@Injectable()
export class LogsRepository implements ILogsRepository {
  constructor(@Inject(PrismaService) private prismaService: PrismaService) {}

  public async getLoginEventCount(): Promise<LoginEventCountResponseDTO | null> {
    const currentMonthRange = this.getDateRange(0);
    const previousMonthRange = this.getDateRange(-1);

    const currentMonthCount = await this.prismaService.log.count({
      where: {
        event: LogEvents.LOGIN,
        createdAt: { gte: currentMonthRange.start, lte: currentMonthRange.end },
        companyName: {
          not: 'PRTE - Tecnologia e Soluções'
        }
      }
    });

    const previousMonthCount = await this.prismaService.log.count({
      where: {
        event: LogEvents.LOGIN,
        createdAt: { gte: previousMonthRange.start, lte: previousMonthRange.end },
        companyName: {
          not: 'PRTE - Tecnologia e Soluções'
        }
      }
    });

    const accessCount = await this.prismaService.log.count({
      where: {
        event: LogEvents.LOGIN,
        companyName: {
          not: 'PRTE - Tecnologia e Soluções'
        }
      }
    });

    return { accessCount, currentMonth: currentMonthCount, previousMonth: previousMonthCount };
  }

  public async getTopCompanyByLoginEventCount(): Promise<TopCompanyByLoginEventCountResponseDTO | null> {
    const currentMonthRange = this.getDateRange();

    const currentMonthCount = await this.prismaService.log.groupBy({
      by: ['companyId', 'companyName'],
      _count: { event: true },
      where: {
        createdAt: { gte: currentMonthRange.start, lte: currentMonthRange.end },
        event: LogEvents.LOGIN,
        companyName: {
          not: 'PRTE - Tecnologia e Soluções'
        }
      },
      orderBy: { _count: { id: 'desc' } },
      take: 1
    });

    if (currentMonthCount.length > 0) {
      const { companyId, companyName, _count } = currentMonthCount[0];

      const accessCount = await this.prismaService.log.count({
        where: {
          event: LogEvents.LOGIN,
          companyId,
          companyName: {
            not: 'PRTE - Tecnologia e Soluções'
          }
        }
      });

      const orderCount = await this.prismaService.project.count({
        where: { companyId }
      });

      return {
        companyId: companyId,
        orderCount: orderCount,
        accessCount: accessCount,
        companyName: companyName,
        currentMonth: _count.event
      };
    }
  }

  public async getTopMonthByAccessCount(
    userId?: number
  ): Promise<TopMonthByAccessCountResponseDTO | null> {
    const result = await this.prismaService.$queryRaw<TopMonthByAccessCountResponseDTO[]>`
      SELECT 
        TO_CHAR(DATE_TRUNC('month', "created_at"), 'Month') AS month, COUNT(*)::INTEGER AS count
      FROM logs
      WHERE 
        event = 'LOGIN' AND created_at >= NOW() - INTERVAL '12 months'
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${userId ? Prisma.sql`AND user_id = ${userId}` : Prisma.empty}
      GROUP BY month
      ORDER BY count DESC
      LIMIT 1;
    `;

    return result[0];
  }

  public async getCompanyTopMonthByAccessCount(
    companyId?: number
  ): Promise<CompanyTopMonthByAccessCountResponseDTO | null> {
    let projectIds: number[] = [];

    if (companyId) {
      const projects = await this.prismaService.project.findMany({
        where: {
          company: { id: companyId }
        }
      });

      projectIds = projects.map((project) => project.id);
    }

    const result = await this.prismaService.$queryRaw<CompanyTopMonthByAccessCountResponseDTO[]>`
      SELECT 
       company_id, TO_CHAR(DATE_TRUNC('month', "created_at"), 'Month') AS month, COUNT(*)::INTEGER AS count
      FROM logs
      WHERE 
        event = 'LOGIN' AND created_at >= NOW() - INTERVAL '12 months'
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${projectIds.length > 0 ? Prisma.sql`AND project_id IN (${Prisma.join(projectIds)})` : Prisma.empty}
      GROUP BY month, company_id
      ORDER BY count DESC
      LIMIT 1;
    `;

    return result[0];
  }

  public async getTopDayByAccessCount(
    userId?: number
  ): Promise<TopDayByAccessCountResponseDTO | null> {
    const result = await this.prismaService.$queryRaw<TopDayByAccessCountResponseDTO[]>`
      SELECT TO_CHAR(DATE (created_at), 'YYYY-MM-DD') as date, COUNT(*)::INTEGER AS count
      FROM logs
      WHERE 
        created_at >= NOW() - INTERVAL '12 months' AND event = 'LOGIN' 
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${userId ? Prisma.sql`AND user_id = ${userId}` : Prisma.empty}
      GROUP BY date
      ORDER BY count DESC
      LIMIT 1;
    `;

    return result[0];
  }

  public async getCompanyTopDayByAccessCount(
    companyId?: number
  ): Promise<CompanyTopDayByAccessCountResponseDTO | null> {
    let projectIds: number[] = [];

    if (companyId) {
      const projects = await this.prismaService.project.findMany({
        where: {
          company: { id: companyId }
        }
      });

      projectIds = projects.map((project) => project.id);
    }

    const result = await this.prismaService.$queryRaw<CompanyTopDayByAccessCountResponseDTO[]>`
      SELECT company_id, TO_CHAR(DATE (created_at), 'YYYY-MM-DD') as date, COUNT(*)::INTEGER AS count
      FROM logs
      WHERE 
        created_at >= NOW() - INTERVAL '12 months' AND event = 'LOGIN' 
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${projectIds.length > 0 ? Prisma.sql`AND project_id IN (${Prisma.join(projectIds)})` : Prisma.empty}
      GROUP BY company_id, date
      ORDER BY count DESC
      LIMIT 1;
    `;

    return result[0];
  }

  public async getTopMonthByOrderCount(
    userId?: number
  ): Promise<TopMonthByOrderCountResponseDTO | null> {
    const result = await this.prismaService.$queryRaw<TopMonthByOrderCountResponseDTO[]>`
      SELECT
        project_name, COUNT(*)::INTEGER as count, TO_CHAR(DATE (created_at), 'YYYY-MM-DD') as date
      FROM logs
      WHERE
        event = 'PROJECT_VIEW'
        AND created_at >= DATE_TRUNC('month', CURRENT_DATE)
        AND created_at < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${userId ? Prisma.sql`AND user_id = ${userId}` : Prisma.empty}  
      GROUP BY project_name, date
      ORDER BY count DESC
      LIMIT 1;
    `;

    return result[0];
  }

  public async getCompanyTopMonthByOrderCount(
    companyId?: number
  ): Promise<CompanyTopMonthByOrderCountResponseDTO | null> {
    let projectIds: number[] = [];

    if (companyId) {
      const projects = await this.prismaService.project.findMany({
        where: {
          company: { id: companyId }
        }
      });

      projectIds = projects.map((project) => project.id);
    }

    const result = await this.prismaService.$queryRaw<CompanyTopMonthByOrderCountResponseDTO[]>`
      SELECT
        company_id, project_name, COUNT(*)::INTEGER as count, TO_CHAR(DATE (created_at), 'YYYY-MM-DD') as date
      FROM logs
      WHERE
        event = 'PROJECT_VIEW'
        AND created_at >= DATE_TRUNC('month', CURRENT_DATE)
        AND created_at < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${projectIds.length > 0 ? Prisma.sql`AND project_id IN (${Prisma.join(projectIds)})` : Prisma.empty}
      GROUP BY project_name, company_id, date
      ORDER BY count DESC
      LIMIT 1;
    `;

    return result[0];
  }

  public async getTopDayByOrderCount(
    userId?: number
  ): Promise<TopDayByOrderCountResponseDTO | null> {
    const topDayDate = await this.prismaService.$queryRaw<TopDayByOrderCountResponseDTO[]>`
      SELECT project_name, COUNT(*)::INTEGER AS count, TO_CHAR(DATE (created_at), 'YYYY-MM-DD') as date
      FROM logs
      WHERE 
        event = 'PROJECT_VIEW' AND created_at >= NOW() - INTERVAL '12 months'
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${userId ? Prisma.sql`AND user_id = ${userId}` : Prisma.empty}  
      GROUP BY project_name, date
      ORDER BY count DESC
      LIMIT 1;
    `;

    return topDayDate[0];
  }

  public async getCompanyTopDayByOrderCount(
    companyId?: number
  ): Promise<CompanyTopDayByOrderCountResponseDTO | null> {
    let projectIds: number[] = [];

    if (companyId) {
      const projects = await this.prismaService.project.findMany({
        where: {
          company: { id: companyId }
        }
      });

      projectIds = projects.map((project) => project.id);
    }

    const topDayDate = await this.prismaService.$queryRaw<CompanyTopDayByOrderCountResponseDTO[]>`
      SELECT 
        company_id, project_name, COUNT(*)::INTEGER AS count, TO_CHAR(DATE (created_at), 'YYYY-MM-DD') as date
      FROM logs
      WHERE 
        event = 'PROJECT_VIEW' AND created_at >= NOW() - INTERVAL '12 months'
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${projectIds.length > 0 ? Prisma.sql`AND project_id IN (${Prisma.join(projectIds)})` : Prisma.empty}  
      GROUP BY company_id, project_name, date
      ORDER BY count DESC
      LIMIT 1;
    `;

    return topDayDate[0];
  }

  public async getLogCountsByPeriod(
    filters: GetLogCountsByPeriodDTO
  ): Promise<LogCountsResponseDTO[]> {
    let groupBy = '';
    let orderBy = '';
    let selectField = '';

    const { userId, endAt, startAt, type, event } = filters;

    switch (type) {
      case 'year':
        selectField = `
        EXTRACT(YEAR FROM "created_at")::INTEGER AS year, 
        EXTRACT(MONTH FROM "created_at")::INTEGER AS period
      `;
        groupBy = 'year, period';
        orderBy = 'year ASC, period ASC';
        break;
      case 'month':
        selectField = 'EXTRACT(MONTH FROM "created_at")::INTEGER AS period';
        groupBy = 'period';
        orderBy = 'period ASC';
        break;
      case 'day':
        selectField = 'EXTRACT(DAY FROM "created_at")::INTEGER AS period';
        groupBy = 'period';
        orderBy = 'period ASC';
        break;
      default:
        selectField = 'EXTRACT(YEAR FROM "created_at")::INTEGER AS period';
        groupBy = 'period';
        orderBy = 'period ASC';
        break;
    }

    return this.prismaService.$queryRaw`
      SELECT
        ${Prisma.raw(selectField)},
        COUNT(*)::INTEGER AS count
      FROM
        "logs"
      WHERE
        ${event === LogEvents.PROJECT_VIEW ? Prisma.sql`"event" = 'PROJECT_VIEW'` : Prisma.sql`"event" = 'LOGIN'`}
        AND "company_name" <> 'PRTE - Tecnologia e Soluções'
        ${userId ? Prisma.sql`AND "user_id" = ${userId}` : Prisma.empty}
        ${startAt ? Prisma.sql`AND "created_at" >= CAST(${startAt} AS DATE)` : Prisma.empty}
        ${endAt ? Prisma.sql`AND "created_at" <= CAST(${endAt} AS DATE)` : Prisma.empty}
      GROUP BY
        ${Prisma.raw(groupBy)}
      ORDER BY
        ${Prisma.raw(orderBy)}
    `;
  }
  public async getCompanyLogCountsByPeriod(
    filters: GetCompanyLogCountsByPeriodDTO
  ): Promise<CompanyLogCountsResponseDTO[]> {
    let groupBy = '';
    let selectField = '';

    const { companyId, endAt, startAt, type, event } = filters;

    switch (type) {
      case 'year':
        selectField = `
        company_id,
        EXTRACT(YEAR FROM "created_at")::INTEGER AS period,
        COUNT(*)::INTEGER AS total_access
      `;
        groupBy = 'company_id, period';
        break;
      case 'month':
        selectField = `
        company_id,
        EXTRACT(MONTH FROM "created_at")::INTEGER AS period,
        COUNT(*)::INTEGER AS total_access
      `;
        groupBy = 'company_id, period';
        break;
      case 'day':
        selectField = `
        company_id,
        EXTRACT(DAY FROM "created_at")::INTEGER AS period,
        COUNT(*)::INTEGER AS total_access
      `;
        groupBy = 'company_id, period';
        break;
      default:
        selectField = `
        company_id,
        EXTRACT(YEAR FROM "created_at")::INTEGER AS period,
        COUNT(*)::INTEGER AS total_access
      `;
        groupBy = 'company_id, period';
        break;
    }

    return this.prismaService.$queryRaw`
      SELECT
        period,
        SUM(total_access)::INTEGER AS count
      FROM (
        SELECT
          ${Prisma.raw(selectField)}
        FROM
          "logs"
        WHERE
          ${event === LogEvents.PROJECT_VIEW ? Prisma.sql`"event" = 'PROJECT_VIEW'` : Prisma.sql`"event" = 'LOGIN'`}
          AND "company_name" <> 'PRTE - Tecnologia e Soluções'
          ${companyId ? Prisma.sql`AND "company_id" = ${companyId}` : Prisma.empty}
          ${startAt ? Prisma.sql`AND "created_at" >= CAST(${startAt} AS DATE)` : Prisma.empty}
          ${endAt ? Prisma.sql`AND "created_at" <= CAST(${endAt} AS DATE)` : Prisma.empty}
        GROUP BY
          ${Prisma.raw(groupBy)}
      ) AS logs
      GROUP BY period
      ORDER BY period ASC
    `;
  }

  public async getTopUserByLoginCountForMonth(
    type: UserTypes
  ): Promise<TopUserByLoginCountForMonthResponseDTO | null> {
    const result = await this.prismaService.$queryRaw<TopUserByLoginCountForMonthResponseDTO[]>`
      SELECT 
        users.id as id, users.id_nav as id_nav, users.name as name,
        users.role as role, logs.company_name as company_name,
        COUNT(*)::INTEGER AS count
      FROM logs
      LEFT JOIN 
        users ON logs.user_id = users.id
      WHERE 
        event = 'LOGIN'
        ${Prisma.raw(`AND users.type = '${type}'`)}
        AND logs.company_name <> 'PRTE - Tecnologia e Soluções' 
        AND logs.created_at >= DATE_TRUNC('month', CURRENT_DATE)
        AND logs.created_at < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
      GROUP BY 
       users.id, users.name, users.role, logs.company_name
      ORDER BY count DESC
      LIMIT 1 
    `;

    return result[0];
  }

  public async findLogsByUserIdByFilters(
    userId: number,
    filters: FindLogsByUserIdByFiltersDTO
  ): Promise<Log[]> {
    const { per = '15', page = '20', event } = filters;

    const skip = (Number(page) - 1) * Number(per);

    return this.prismaService.log.findMany({
      where: {
        event: event,
        user: { id: userId },
        companyName: { not: 'PRTE - Tecnologia e Soluções' }
      },
      orderBy: { createdAt: 'desc' },
      take: Number(per),
      skip: Number(skip)
    });
  }

  public async getCompanyLoginEventCount(): Promise<CompanyLoginEventCountResponseDTO | null> {
    const currentMonthRange = this.getDateRange(0);
    const previousMonthRange = this.getDateRange(-1);

    const [currentMonth, previousMonth, accessCount] = await Promise.all([
      this.prismaService.log.count({
        where: {
          event: 'LOGIN',
          companyName: { not: 'PRTE - Tecnologia e Soluções' },
          createdAt: { gte: currentMonthRange.start, lte: currentMonthRange.end }
        }
      }),
      this.prismaService.log.count({
        where: {
          event: 'LOGIN',
          companyName: { not: 'PRTE - Tecnologia e Soluções' },
          createdAt: { gte: previousMonthRange.start, lte: previousMonthRange.end }
        }
      }),
      this.prismaService.$queryRaw`
        SELECT SUM(count)::INTEGER AS count FROM (
          SELECT company_id, COUNT(*)
          FROM logs
          WHERE event = 'LOGIN' AND company_name <> 'PRTE - Tecnologia e Soluções'
          GROUP BY company_id
        ) as company_access_counts
      `
    ]);

    return { currentMonth, previousMonth, accessCount: accessCount[0]?.count ?? 0 };
  }

  public async getProjectViewEventCount(): Promise<ProjectViewEventCountResponseDTO | null> {
    const currentMonthRange = this.getDateRange(0);

    const project = await this.prismaService.log.findFirst({
      where: {
        event: 'PROJECT_VIEW',
        companyName: { not: 'PRTE - Tecnologia e Soluções' },
        createdAt: { gte: currentMonthRange.start, lte: currentMonthRange.end }
      }
    });

    if (project) {
      const totalProjectView = await this.prismaService.log.count({
        where: {
          event: 'PROJECT_VIEW',
          projectId: project.projectId
        }
      });

      const currentMonthCount = await this.prismaService.log.count({
        where: {
          projectId: project.projectId,
          createdAt: { gte: currentMonthRange.start, lte: currentMonthRange.end }
        }
      });

      return { name: project.projectName, totalProjectView, currentMonthCount };
    }

    return null;
  }

  public async getProjectTopMonthByProjectViewCount(
    projectId?: number
  ): Promise<ProjectTopMonthByProjectViewCountResponseDTO | null> {
    const result = await this.prismaService.$queryRaw<
      ProjectTopMonthByProjectViewCountResponseDTO[]
    >`
      SELECT 
        project_id, TO_CHAR(DATE_TRUNC('month', "created_at"), 'Month') AS month, COUNT(*)::INTEGER AS count
      FROM logs
      WHERE 
        created_at >= NOW() - INTERVAL '12 months' 
        AND event = 'PROJECT_VIEW' AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${projectId ? Prisma.sql`AND project_id = ${projectId}` : Prisma.empty}
      GROUP BY project_id, month
      ORDER BY count DESC
      LIMIT 1;
    `;

    return result[0];
  }

  public async getProjectTopDayByProjectViewCount(
    projectId?: number
  ): Promise<ProjectDayMonthByProjectViewCountResponseDTO | null> {
    const result = await this.prismaService.$queryRaw<
      ProjectDayMonthByProjectViewCountResponseDTO[]
    >`
      SELECT 
        project_id, project_name, COUNT(*)::INTEGER AS count, TO_CHAR(DATE (created_at), 'YYYY-MM-DD') as date
      FROM logs
      WHERE 
        created_at >= NOW() - INTERVAL '12 months' AND event = 'PROJECT_VIEW' 
        AND company_name <> 'PRTE - Tecnologia e Soluções'
        ${projectId ? Prisma.sql`AND project_id = ${projectId}` : Prisma.empty}
      GROUP BY project_id, project_name, date
      ORDER BY count DESC
      LIMIT 1;
    `;

    return result[0];
  }

  public async getProjectTopMonthByProjectView(): Promise<ProjectTopMonthByProjectViewResponseDTO | null> {
    const result = await this.prismaService.$queryRaw<object[]>`
      SELECT
        project_id, project_name, COUNT(*)::INTEGER AS current_month_count
      FROM logs  
      WHERE
        event = 'PROJECT_VIEW'
        AND created_at >= DATE_TRUNC('month', CURRENT_DATE)
        AND created_at < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
        AND company_name <> 'PRTE - Tecnologia e Soluções'
      GROUP BY project_id, project_name
      ORDER BY current_month_count DESC
      LIMIT 1;
    `;

    if (result.length) {
      const count = await this.prismaService.log.count({
        where: {
          projectId: result[0]['project_id'],
          event: LogEvents.PROJECT_VIEW
        }
      });

      return {
        totalProjectViewCount: count,
        projectName: result[0]['project_name'],
        currentMonthCount: result[0]['current_month_count']
      };
    }

    return null;
  }

  public async findByCompanyIdCount(companyId: number): Promise<number> {
    return this.prismaService.log.count({
      where: { companyId: companyId, event: LogEvents.LOGIN }
    });
  }

  public async findByCompanyIdMostAccessedProject(companyId: number): Promise<Log | null> {
    const company = await this.prismaService.log.findFirst({
      where: {
        companyId: companyId,
        event: LogEvents.PROJECT_VIEW
      },
      orderBy: { createdAt: 'desc' },
      take: 1
    });

    return company;
  }

  public async findByIdCompanyProjectViewEvent(
    data: FindByIdCompanyProjectViewEventDTO
  ): Promise<FindByIdCompanyProjectViewEventResponseDTO[]> {
    const { per = '15', page = '20' } = data;
    const skip = (Number(page) - 1) * Number(per);

    const projects = await this.prismaService.project.findMany({
      where: {
        company: { id: data.companyId }
      }
    });

    const projectIds = projects.map((project) => project.id);

    const logs = await this.prismaService.log.groupBy({
      by: ['projectId', 'projectName'],
      where: {
        projectId: { in: projectIds },
        event: LogEvents.PROJECT_VIEW
      },
      _count: {
        projectId: true
      },
      _max: {
        idNav: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: {
        _count: {
          projectId: 'desc'
        }
      },
      take: Number(per),
      skip: Number(skip)
    });

    return logs.map((log) => ({
      id: log._max.idNav,
      name: log.projectName,
      total_access: log._count.projectId,
      created_at: log._max.createdAt,
      updated_at: log._max.updatedAt
    }));
  }

  public async findByIdCompanyLoginEvent(data: FindByIdCompanyLoginEventDTO) {
    const { per = '15', page = '20' } = data;
    const skip = (Number(page) - 1) * Number(per);

    const logs = await this.prismaService.log.groupBy({
      by: ['userId', 'userName'],
      where: {
        companyId: data.companyId,
        event: LogEvents.LOGIN
      },
      _count: {
        userId: true
      },
      _max: {
        idNav: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: {
        _count: {
          userId: 'desc'
        }
      },
      take: Number(per),
      skip: Number(skip)
    });

    return logs.map((log) => ({
      id: log._max.idNav,
      name: log.userName,
      total_access: log._count.userId,
      created_at: log._max.createdAt,
      updated_at: log._max.updatedAt
    }));
  }

  public async findByProjectIdProjectViewEventCount(projectId: number): Promise<number> {
    const result = await this.prismaService.log.groupBy({
      by: ['projectId', 'projectName'],
      where: {
        projectId: projectId,
        event: LogEvents.PROJECT_VIEW,
        companyName: { not: 'PRTE - Tecnologia e Soluções' }
      },
      _count: {
        event: true
      },
      orderBy: { projectId: 'desc' },
      take: 1
    });

    if (!result.length) return 0;

    return result[0]._count.event;
  }

  public async findByProjectIdMostProjectView(projectId: number) {
    const log = await this.prismaService.log.findFirst({
      where: {
        projectId,
        event: LogEvents.PROJECT_VIEW,
        companyName: { not: 'PRTE - Tecnologia e Soluções' }
      },
      orderBy: { createdAt: 'desc' },
      take: 1
    });

    return log.id ? log.userName : null;
  }

  async getUserAccessDataByProjectId({
    projectId,
    page = '1',
    per = '15'
  }: GetUserAccessDataByProjectIdDTO) {
    const skip = (Number(page) - 1) * Number(per);

    const logs = await this.prismaService.log.groupBy({
      by: ['userId', 'userName', 'projectId'],
      where: {
        projectId: projectId,
        companyName: { not: 'PRTE - Tecnologia e Soluções' }
      },
      _min: {
        createdAt: true
      },
      _max: {
        idNav: true,
        createdAt: true
      },
      orderBy: { projectId: 'asc' },
      take: Number(per),
      skip: Number(skip)
    });

    return logs.map((log) => ({
      id: log._max.idNav,
      user_name: log.userName,
      created_at: log._min.createdAt,
      updated_at: log._max.createdAt
    }));
  }

  public async getProjectLogCountsByPeriod(
    data: GetProjectLogCountsByPeriodDTO
  ): Promise<ProjectLogCountsResponseDTO[]> {
    let selectField =
      'EXTRACT(YEAR FROM "created_at")::INTEGER AS period, COUNT(*)::INTEGER AS count';

    if (data.type === 'month') {
      selectField =
        'EXTRACT(MONTH FROM "created_at")::INTEGER AS period, COUNT(*)::INTEGER AS count';
    }

    const result = await this.prismaService.$queryRaw<ProjectLogCountsResponseDTO[]>`
      SELECT
        ${Prisma.raw(selectField)}
      FROM logs
      WHERE
        event = 'PROJECT_VIEW'
        ${data.projectId ? Prisma.sql`AND project_id = ${data.projectId}` : Prisma.empty}
        ${data.startAt ? Prisma.sql`AND "created_at" >= CAST(${data.startAt} AS DATE)` : Prisma.empty}
        ${data.endAt ? Prisma.sql`AND "created_at" <= CAST(${data.endAt} AS DATE)` : Prisma.empty}
      GROUP BY period
      ORDER BY period ASC
  `;

    return result;
  }

  private getDateRange(monthOffset = 0): { start: Date; end: Date } {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const end = new Date(now.getFullYear(), now.getMonth() + monthOffset + 1, 0);

    return { start, end };
  }
}
