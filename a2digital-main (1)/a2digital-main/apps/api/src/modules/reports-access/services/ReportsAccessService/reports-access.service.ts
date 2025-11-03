/* eslint-disable no-case-declarations */
import { Inject, Injectable } from '@nestjs/common';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type { ILogsRepository } from '../../repositories/LogsRepository/ILogs.repository';

import { LogEvents } from 'database';
import type { IUserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/IUserDepartments.repository';
import type { GetReportChartQueryDTO } from '../../dtos/GetReportChartQuery.dto';

import { calculatePercentageIncrease } from '../../helpers/calculatePercentageIncrease';

@Injectable()
export class ReportsAccessService {
  constructor(
    @Inject('ILogsRepository') private readonly logsRepository: ILogsRepository,
    @Inject('IUsersRepository') private readonly usersRepository: IUsersRepository,
    @Inject('IProjectRepository') private readonly projectRepository: IProjectRepository,
    @Inject('ICompaniesRepository') private readonly companyRepository: ICompaniesRepository,
    @Inject('IUserDepartmentsRepository') private readonly userDepartmentsRepository: IUserDepartmentsRepository
  ) {}

  public async fetchUserAndCompanyAccessReports() {
    let projectTotal = 0;

    const [ user, userLogins, companyLogins, company ] = await Promise.all([
      this.usersRepository.findUsersCount(),
      this.logsRepository.getLoginEventCount(),
      this.logsRepository.getTopCompanyByLoginEventCount(),
      this.companyRepository.getTopCompaniesAndOrders()
    ]);

    if (companyLogins?.companyId) {
      projectTotal = await this.projectRepository.findByCompanyIdCount(companyLogins.companyId);
    }

    const accessPercentage = calculatePercentageIncrease(userLogins.currentMonth, userLogins.previousMonth);

    const userPercentage = calculatePercentageIncrease(user.currentMonth, user.previousMonth);

    return {
      user: {
        percentage: `${userPercentage}%`,
        activeTotal: user.activeCount,
        currentMonth: user.currentMonth,
        previousMonth: user.previousMonth
      },
      userAccess: {
        percentage: `${accessPercentage}%`,
        accessTotal: userLogins.accessCount,
        currentMonth: userLogins.currentMonth,
        previousMonth: userLogins.previousMonth
      },
      companyAccess: {
        projectTotal: companyLogins?.companyId ? projectTotal : 0,
        name: companyLogins?.companyName ? companyLogins?.companyName : null,
        orderCount: companyLogins?.orderCount ? companyLogins?.orderCount : 0,
        accessTotal: companyLogins?.accessCount ? companyLogins?.accessCount : 0,
        currentMonth: companyLogins?.currentMonth ? companyLogins?.currentMonth : 0
      },
      company: {
        name: company?.companyName ? company?.companyName : null,
        projectTotal: company?.totalProjects ? company?.totalProjects : 0,
        ongoingProjects: company?.ongoingProjects ? company?.ongoingProjects : 0,
        completedProjects: company?.completedProjects ? company?.completedProjects : 0
      }
    };
  }

  public async getReportsChart(filters: GetReportChartQueryDTO) {
    switch (filters.event) {
      case LogEvents.LOGIN:
        const [ topMonthByAccessCount, topDayByAccessCount, chartLogin ] = await Promise.all([
          this.logsRepository.getTopMonthByAccessCount(),
          this.logsRepository.getTopDayByAccessCount(),
          this.logsRepository.getLogCountsByPeriod(filters)
        ]);

        return {
          chart: chartLogin,
          day: topDayByAccessCount && { date: topDayByAccessCount.date, count: topDayByAccessCount.count },
          month: topMonthByAccessCount && { month: topMonthByAccessCount.month, count: topMonthByAccessCount.count }
        };
      case LogEvents.PROJECT_VIEW:
        const [ topMonthByOrderCount, topDayByOrderCount, chartProjectView ] = await Promise.all([
          this.logsRepository.getTopMonthByOrderCount(),
          this.logsRepository.getTopDayByOrderCount(),
          this.logsRepository.getLogCountsByPeriod(filters)
        ]);

        return {
          chart: chartProjectView,
          day: topDayByOrderCount && {
            date: topDayByOrderCount.date,
            count: topDayByOrderCount.count,
            project_name: topDayByOrderCount.project_name
          },
          month: topMonthByOrderCount && {
            date: topMonthByOrderCount.date,
            count: topMonthByOrderCount.count,
            project_name: topMonthByOrderCount.project_name
          }
        };
    }
  }
}
