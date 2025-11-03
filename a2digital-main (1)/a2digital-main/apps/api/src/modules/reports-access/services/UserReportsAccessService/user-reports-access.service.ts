/* eslint-disable no-case-declarations */
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { LogEvents, UserTypes } from 'database';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IUserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/IUserDepartments.repository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type {
  FindLogsByUserIdByFiltersDTO,
  GetLogCountsByPeriodDTO,
  IListUserReportAccessDTO
} from '../../dtos/ReportsAccess.dto';
import { calculatePercentageIncrease } from '../../helpers/calculatePercentageIncrease';
import type { ILogsRepository } from '../../repositories/LogsRepository/ILogs.repository';

@Injectable()
export class UserReportsAccessService {
  constructor(
    @Inject('ILogsRepository') private readonly logsRepository: ILogsRepository,
    @Inject('IUsersRepository') private readonly usersRepository: IUsersRepository,
    @Inject('IProjectRepository') private readonly projectRepository: IProjectRepository,
    @Inject('ICompaniesRepository') private readonly companyRepository: ICompaniesRepository,
    @Inject('IUserDepartmentsRepository')
    private readonly userDepartmentsRepository: IUserDepartmentsRepository
  ) {}

  public async getAllUserCompleteReports() {
    let external = null;
    let internal = null;

    const [user, externalUserLogs, internalUserLogs] = await Promise.all([
      this.usersRepository.findUsersCount(),
      this.logsRepository.getTopUserByLoginCountForMonth(UserTypes.CUSTOMER),
      this.logsRepository.getTopUserByLoginCountForMonth(UserTypes.A2)
    ]);

    const percentage = calculatePercentageIncrease(user.currentMonth, user.previousMonth);

    if (externalUserLogs) {
      const externalUserDepartments = await this.userDepartmentsRepository.findByUserId(
        externalUserLogs.id
      );

      external = {
        id: externalUserLogs.id_nav,
        name: externalUserLogs.name,
        role: externalUserLogs.role,
        access_total: externalUserLogs.count,
        company_name: externalUserLogs.company_name,
        departments: externalUserDepartments.map((department) => department.companyDepartment)
      };
    }

    if (internalUserLogs) {
      const internalUserDepartments = await this.userDepartmentsRepository.findByUserId(
        internalUserLogs.id
      );

      internal = {
        id: internalUserLogs.id_nav,
        name: internalUserLogs.name,
        role: internalUserLogs.role,
        access_total: internalUserLogs.count,
        company_name: internalUserLogs.company_name,
        departments: internalUserDepartments.map((department) => department.companyDepartment)
      };
    }

    return {
      user: {
        percentage: `${percentage}%`,
        active_total: user.activeCount,
        current_month: user.currentMonth,
        previous_month: user.previousMonth
      },
      external,
      internal
    };
  }

  public async findLogsByUserIdByFilters(
    userId: string,
    query: FindLogsByUserIdByFiltersDTO
  ): Promise<any> {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    return this.logsRepository.findLogsByUserIdByFilters(user.id, query);
  }

  public async listAllUserReports(query: IListUserReportAccessDTO) {
    return this.usersRepository.listUserReportAccess(query);
  }

  public async getByUserIdReportsChart(userId: string, data: GetLogCountsByPeriodDTO) {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    switch (data.event) {
      case LogEvents.LOGIN:
        const [topMonthByAccessCount, topDayByAccessCount, accessChart] = await Promise.all([
          this.logsRepository.getTopMonthByAccessCount(user.id),
          this.logsRepository.getTopDayByAccessCount(user.id),
          this.logsRepository.getLogCountsByPeriod({ ...data, userId: user.id })
        ]);

        return {
          chart: accessChart,
          month: topMonthByAccessCount && {
            month: topMonthByAccessCount.month,
            count: topMonthByAccessCount.count
          },
          day: topDayByAccessCount && {
            date: topDayByAccessCount.date,
            count: topDayByAccessCount.count
          }
        };
      case LogEvents.PROJECT_VIEW:
        const [topMonthByOrderCount, topDayByOrderCount, projectViewChart] = await Promise.all([
          this.logsRepository.getTopMonthByOrderCount(user.id),
          this.logsRepository.getTopDayByOrderCount(user.id),
          this.logsRepository.getLogCountsByPeriod({ ...data, userId: user.id })
        ]);

        return {
          chart: projectViewChart,
          month: topMonthByOrderCount && {
            date: topMonthByOrderCount.date,
            count: topMonthByOrderCount.count,
            project_name: topMonthByOrderCount.project_name
          },
          day: topDayByOrderCount && {
            date: topDayByOrderCount.date,
            count: topDayByOrderCount.count,
            project_name: topDayByOrderCount.project_name
          }
        };
    }
  }
}
