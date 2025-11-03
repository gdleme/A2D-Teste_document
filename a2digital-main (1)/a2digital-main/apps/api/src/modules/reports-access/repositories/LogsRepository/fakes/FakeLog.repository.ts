import { type Log, LogEvents, type UserTypes } from 'database';
/* eslint-disable camelcase */
import type {
  CompanyLogCountsResponseDTO,
  CompanyLoginEventCountResponseDTO,
  CompanyTopDayByAccessCountResponseDTO,
  CompanyTopDayByOrderCountResponseDTO,
  CompanyTopMonthByAccessCountResponseDTO,
  CompanyTopMonthByOrderCountResponseDTO,
  FindByIdCompanyLoginEventDTO,
  FindByIdCompanyLoginEventResponseDTO,
  FindByIdCompanyProjectViewEventDTO,
  FindByIdCompanyProjectViewEventResponseDTO,
  FindLogsByUserIdByFiltersDTO,
  GetCompanyLogCountsByPeriodDTO,
  GetLogCountsByPeriodDTO,
  GetProjectLogCountsByPeriodDTO,
  GetUserAccessDataByProjectIdDTO,
  GetUserAccessDataByProjectIdResponseDTO,
  LogCountsResponseDTO,
  LoginEventCountResponseDTO,
  ProjectDayMonthByProjectViewCountResponseDTO,
  ProjectLogCountsResponseDTO,
  ProjectTopMonthByProjectViewCountResponseDTO,
  ProjectTopMonthByProjectViewResponseDTO,
  ProjectViewEventCountResponseDTO,
  TopCompanyByLoginEventCountResponseDTO,
  TopDayByAccessCountResponseDTO,
  TopDayByOrderCountResponseDTO,
  TopMonthByAccessCountResponseDTO,
  TopMonthByOrderCountResponseDTO,
  TopUserByLoginCountForMonthResponseDTO
} from 'src/modules/reports-access/dtos/ReportsAccess.dto';
import type { ILogsRepository } from '../ILogs.repository';

export class FakeLogRepository implements ILogsRepository {
  private logs: Log[] = [];

  public async create(data: Log): Promise<Log> {
    this.logs.push(data);
    return data;
  }

  public async getLoginEventCount(): Promise<LoginEventCountResponseDTO | null> {
    const currentMonthRange = this.getDateRange(0);
    const previousMonthRange = this.getDateRange(-1);

    let currentMonthCount = 0;
    let previousMonthCount = 0;
    let accessCount = 0;

    this.logs.forEach((log) => {
      if (log.event === LogEvents.LOGIN) {
        accessCount++;

        if (log.createdAt >= currentMonthRange.start && log.createdAt <= currentMonthRange.end) {
          currentMonthCount++;
        } else if (
          log.createdAt >= previousMonthRange.start &&
          log.createdAt <= previousMonthRange.end
        ) {
          previousMonthCount++;
        }
      }
    });

    return { accessCount, currentMonth: currentMonthCount, previousMonth: previousMonthCount };
  }

  public async getTopCompanyByLoginEventCount(): Promise<TopCompanyByLoginEventCountResponseDTO | null> {
    const currentDate = new Date();
    const currentMonthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const currentMonthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

    const companyLogCounts = this.logs
      .filter(
        (log) =>
          log.createdAt >= currentMonthStart &&
          log.createdAt <= currentMonthEnd &&
          log.event === LogEvents.LOGIN
      )
      .reduce(
        (acc, log) => {
          if (!acc[log.companyId]) {
            acc[log.companyId] = {
              companyId: log.companyId,
              companyName: log.companyName,
              count: 0
            };
          }

          acc[log.companyId].count++;
          return acc;
        },
        {} as Record<string, { companyId: number; companyName: string; count: number }>
      );

    const topCompany = Object.values(companyLogCounts).sort((a, b) => b.count - a.count)[0];

    if (topCompany) {
      const accessCount = this.logs.filter(
        (log) => log.event === LogEvents.LOGIN && log.companyId === topCompany.companyId
      ).length;

      const orderCount = 0;

      return {
        orderCount: orderCount,
        accessCount: accessCount,
        currentMonth: topCompany.count,
        companyId: topCompany.companyId,
        companyName: topCompany.companyName
      };
    }

    return null;
  }

  public async getTopMonthByAccessCount(
    userId?: number
  ): Promise<TopMonthByAccessCountResponseDTO | null> {
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    const filteredLogs = this.logs.filter(
      (log) =>
        log.event === LogEvents.LOGIN &&
        log.createdAt >= twelveMonthsAgo &&
        (!userId || log.userId === userId)
    );

    const monthCounts = filteredLogs.reduce(
      (acc, log) => {
        const month = log.createdAt.toLocaleString('default', { month: 'long' });

        if (!acc[month]) {
          acc[month] = 0;
        }

        acc[month]++;
        return acc;
      },
      {} as Record<string, number>
    );

    const topMonth = Object.entries(monthCounts).sort((a, b) => b[1] - a[1])[0];

    if (topMonth) {
      return {
        month: topMonth[0],
        count: topMonth[1]
      };
    }

    return null;
  }

  public async getCompanyTopMonthByAccessCount(
    userId?: number
  ): Promise<CompanyTopMonthByAccessCountResponseDTO | null> {
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    const filteredLogs = this.logs.filter(
      (log) =>
        log.event === LogEvents.LOGIN &&
        log.createdAt >= twelveMonthsAgo &&
        (!userId || log.userId === userId)
    );

    const companyMonthCounts = filteredLogs.reduce(
      (acc, log) => {
        const month = log.createdAt.toLocaleString('default', { month: 'long' });
        const key = `${log.companyId}-${month}`;

        if (!acc[key]) {
          acc[key] = { companyId: log.companyId, companyName: log.companyName, month, count: 0 };
        }

        acc[key].count++;

        return acc;
      },
      {} as Record<string, { companyId: number; companyName: string; month: string; count: number }>
    );

    const topCompanyMonth = Object.values(companyMonthCounts).sort((a, b) => b.count - a.count)[0];

    if (topCompanyMonth) {
      return {
        count: topCompanyMonth.count,
        month: topCompanyMonth.month,
        company_id: topCompanyMonth.companyId
      };
    }

    return null;
  }

  public async getTopDayByAccessCount(
    userId?: number
  ): Promise<TopDayByAccessCountResponseDTO | null> {
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    const filteredLogs = this.logs.filter(
      (log) =>
        log.event === LogEvents.LOGIN &&
        log.createdAt >= twelveMonthsAgo &&
        (!userId || log.userId === userId)
    );

    const dayCounts = filteredLogs.reduce(
      (acc, log) => {
        const day = log.createdAt.toISOString().split('T')[0];

        if (!acc[day]) {
          acc[day] = { date: day, count: 0 };
        }

        acc[day].count++;

        return acc;
      },
      {} as Record<string, { date: string; count: number }>
    );

    const topDay = Object.values(dayCounts).sort((a, b) => b.count - a.count)[0];

    if (topDay) {
      return {
        date: new Date(topDay.date),
        count: topDay.count
      };
    }

    return null;
  }

  public async getCompanyTopDayByAccessCount(
    userId?: number
  ): Promise<CompanyTopDayByAccessCountResponseDTO | null> {
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    const filteredLogs = this.logs.filter(
      (log) =>
        log.event === LogEvents.LOGIN &&
        log.createdAt >= twelveMonthsAgo &&
        (!userId || log.userId === userId)
    );

    const companyDayCounts = filteredLogs.reduce(
      (acc, log) => {
        const day = log.createdAt.toISOString().split('T')[0];
        const companyKey = `${log.companyId}-${day}`;

        if (!acc[companyKey]) {
          acc[companyKey] = { companyId: log.companyId, date: day, count: 0 };
        }

        acc[companyKey].count++;

        return acc;
      },
      {} as Record<string, { companyId: number; date: string; count: number }>
    );

    const topCompanyDay = Object.values(companyDayCounts).sort((a, b) => b.count - a.count)[0];

    if (topCompanyDay) {
      return {
        company_id: topCompanyDay.companyId,
        date: new Date(topCompanyDay.date),
        count: topCompanyDay.count
      };
    }

    return null;
  }

  private getDateRange(monthOffset = 0): { start: Date; end: Date } {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const end = new Date(now.getFullYear(), now.getMonth() + monthOffset + 1, 0);

    return { start, end };
  }
  getProjectTopMonthByProjectView(): Promise<ProjectTopMonthByProjectViewResponseDTO | null> {
    throw new Error('Method not implemented.');
  }
  getProjectViewEventCount(): Promise<ProjectViewEventCountResponseDTO | null> {
    throw new Error('Method not implemented.');
  }
  getProjectTopDayByProjectViewCount(): Promise<ProjectDayMonthByProjectViewCountResponseDTO | null> {
    throw new Error('Method not implemented.');
  }
  getProjectTopMonthByProjectViewCount(): Promise<ProjectTopMonthByProjectViewCountResponseDTO | null> {
    throw new Error('Method not implemented.');
  }

  getCompanyTopMonthByOrderCount(
    userId?: number
  ): Promise<CompanyTopMonthByOrderCountResponseDTO | null> {
    throw new Error('Method not implemented.');
  }
  getCompanyTopDayByOrderCount(
    userId?: number
  ): Promise<CompanyTopDayByOrderCountResponseDTO | null> {
    throw new Error('Method not implemented.');
  }
  getCompanyLogCountsByPeriod(
    data: GetCompanyLogCountsByPeriodDTO
  ): Promise<CompanyLogCountsResponseDTO[]> {
    throw new Error('Method not implemented.');
  }

  getTopMonthByOrderCount(userId?: number): Promise<TopMonthByOrderCountResponseDTO | null> {
    throw new Error('Method not implemented.');
  }
  getLogCountsByPeriod(data: GetLogCountsByPeriodDTO): Promise<LogCountsResponseDTO[]> {
    throw new Error('Method not implemented.');
  }
  getTopDayByOrderCount(userId?: number): Promise<TopDayByOrderCountResponseDTO | null> {
    throw new Error('Method not implemented.');
  }
  getTopUserByLoginCountForMonth(
    type: UserTypes
  ): Promise<TopUserByLoginCountForMonthResponseDTO | null> {
    throw new Error('Method not implemented.');
  }
  findLogsByUserIdByFilters(userId: number, filters: FindLogsByUserIdByFiltersDTO): Promise<Log[]> {
    throw new Error('Method not implemented.');
  }
  getCompanyLoginEventCount(): Promise<CompanyLoginEventCountResponseDTO | null> {
    throw new Error('Method not implemented.');
  }

  public async findByCompanyIdCount(companyId: number): Promise<number> {
    throw new Error('Method not implemented.');
  }

  public async findByCompanyIdMostAccessedProject(companyId: number): Promise<Log | null> {
    throw new Error('Method not implemented.');
  }

  findByIdCompanyProjectViewEvent(
    data: FindByIdCompanyProjectViewEventDTO
  ): Promise<FindByIdCompanyProjectViewEventResponseDTO[]> {
    throw new Error('Method not implemented.');
  }
  findByIdCompanyLoginEvent(
    data: FindByIdCompanyLoginEventDTO
  ): Promise<FindByIdCompanyLoginEventResponseDTO[]> {
    throw new Error('Method not implemented.');
  }

  public async findByProjectIdProjectViewEventCount(projectId: number): Promise<number> {
    throw new Error('Method not implemented.');
  }

  public async findByProjectIdMostProjectView(projectId: number): Promise<string | null> {
    throw new Error('Method not implemented.');
  }

  public async getUserAccessDataByProjectId(
    _data: GetUserAccessDataByProjectIdDTO
  ): Promise<GetUserAccessDataByProjectIdResponseDTO[]> {
    throw new Error('Method not implemented.');
  }

  getProjectLogCountsByPeriod(
    data: GetProjectLogCountsByPeriodDTO
  ): Promise<ProjectLogCountsResponseDTO[]> {
    throw new Error('Method not implemented.');
  }
}
