/* eslint-disable camelcase */
/* eslint-disable no-case-declarations */
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { LogEvents } from 'database';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { calculatePercentageIncrease } from '../../helpers/calculatePercentageIncrease';
import type { ILogsRepository } from '../../repositories/LogsRepository/ILogs.repository';
import type {
  CompanyByIdReportsAccessQuery,
  CompanyReportsAccessChartQuery,
  CompanyReportsAccessQuery
} from '../../validators/company-reports-access.validator';

@Injectable()
export class CompanyReportsAccessService {
  constructor(
    @Inject('ILogsRepository') private readonly logsRepository: ILogsRepository,
    @Inject('IProjectRepository') private readonly projectRepository: IProjectRepository,
    @Inject('ICompaniesRepository') private readonly companiesRepository: ICompaniesRepository,
    @Inject('IUsersRepository') private readonly usersRepository: IUsersRepository
  ) {}
  public async fetchCompanyAccessReports() {
    const [
      companyLoginEventCount,
      countProjectsByIntegrationCompany,
      topCompanyByLoginEventCount,
      companiesIntegrationCount
    ] = await Promise.all([
      this.logsRepository.getCompanyLoginEventCount(),
      this.projectRepository.getCountProjectsByIntegrationCompany(true),
      this.logsRepository.getTopCompanyByLoginEventCount(),
      this.companiesRepository.getCompaniesIntegrationCount()
    ]);

    const percentage = calculatePercentageIncrease(
      companyLoginEventCount.currentMonth,
      companyLoginEventCount.previousMonth
    );

    return {
      companies: {
        percentage: percentage,
        order_count: countProjectsByIntegrationCompany,
        access_count: companyLoginEventCount.accessCount,
        company_integration_count: companiesIntegrationCount,
        current_month_count: companyLoginEventCount.currentMonth,
        previous_month_count: companyLoginEventCount.previousMonth
      },
      top_month_company: {
        name: topCompanyByLoginEventCount.companyName,
        access_count: topCompanyByLoginEventCount.accessCount,
        current_month_count: topCompanyByLoginEventCount.currentMonth,
        order_count: topCompanyByLoginEventCount.orderCount
      }
    };
  }

  public async getAll(query: CompanyReportsAccessQuery) {
    return this.companiesRepository.findAllCompanyWithLogs(query);
  }

  public async getChart(query: CompanyReportsAccessChartQuery) {
    switch (query.event) {
      case LogEvents.LOGIN:
        const [chartLogin, companyTopDayByAccessCount, companyTopMonthByAccessCount] = await Promise.all([
          this.logsRepository.getCompanyLogCountsByPeriod(query),
          this.logsRepository.getCompanyTopDayByAccessCount(),
          this.logsRepository.getCompanyTopMonthByAccessCount()
        ]);

        return {
          chart: chartLogin,
          day: companyTopDayByAccessCount && {
            date: companyTopDayByAccessCount.date,
            count: companyTopDayByAccessCount.count
          },
          month: companyTopMonthByAccessCount && {
            month: companyTopMonthByAccessCount.month,
            count: companyTopMonthByAccessCount.count
          }
        };

      case LogEvents.PROJECT_VIEW:
        const [chartProjectView, companyTopDayByOrderCount, companyTopMonthByOrderCount] = await Promise.all([
          this.logsRepository.getCompanyLogCountsByPeriod(query),
          this.logsRepository.getCompanyTopDayByOrderCount(),
          this.logsRepository.getCompanyTopMonthByOrderCount()
        ]);

        return {
          chart: chartProjectView,
          day: companyTopDayByOrderCount && {
            date: companyTopDayByOrderCount.date,
            count: companyTopDayByOrderCount.count,
            project_name: companyTopDayByOrderCount.project_name
          },
          month: companyTopMonthByOrderCount && {
            date: companyTopMonthByOrderCount.date,
            count: companyTopMonthByOrderCount.count,
            project_name: companyTopMonthByOrderCount.project_name
          }
        };
    }
  }

  public async getById(companyId: string) {
    const company = await this.companiesRepository.findByCompanyIdNavWithProjectsAndUsersCount(companyId);

    if (!company) {
      throw new NotFoundException(`Company with id = ${companyId} not found`);
    }

    const [total_access, mostAccessedProject] = await Promise.all([
      this.logsRepository.findByCompanyIdCount(company.id),
      this.logsRepository.findByCompanyIdMostAccessedProject(company.id)
    ]);

    return {
      id: company.idNav,
      name: company.name,
      document: company.document,
      total_access: total_access,
      total_users: company._count.users,
      total_projects: company._count.projects,
      most_accessed_project_name: mostAccessedProject?.projectName
    };
  }

  public async getChartById(companyId: string, query: CompanyReportsAccessChartQuery) {
    const company = await this.companiesRepository.findByIdNav(companyId);

    if (!company) {
      throw new NotFoundException(`Company with id = ${companyId} not found`);
    }

    switch (query.event) {
      case LogEvents.LOGIN:
        const [chartLogin, companyTopDayByAccessCount, companyTopMonthByAccessCount] = await Promise.all([
          this.logsRepository.getCompanyLogCountsByPeriod({
            ...query,
            companyId: company.id
          }),
          this.logsRepository.getCompanyTopDayByAccessCount(company.id),
          this.logsRepository.getCompanyTopMonthByAccessCount(company.id)
        ]);

        return {
          chart: chartLogin,
          day: companyTopDayByAccessCount && {
            date: companyTopDayByAccessCount.date,
            count: companyTopDayByAccessCount.count
          },
          month: companyTopMonthByAccessCount && {
            month: companyTopMonthByAccessCount.month,
            count: companyTopMonthByAccessCount.count
          }
        };

      case LogEvents.PROJECT_VIEW:
        const [chartProjectView, companyTopDayByOrderCount, companyTopMonthByOrderCount] = await Promise.all([
          this.logsRepository.getCompanyLogCountsByPeriod({
            ...query,
            companyId: company.id
          }),
          this.logsRepository.getCompanyTopDayByOrderCount(company.id),
          this.logsRepository.getCompanyTopMonthByOrderCount(company.id)
        ]);

        return {
          chart: chartProjectView,
          day: companyTopDayByOrderCount && {
            date: companyTopDayByOrderCount.date,
            count: companyTopDayByOrderCount.count,
            project_name: companyTopDayByOrderCount.project_name
          },
          month: companyTopMonthByOrderCount && {
            date: companyTopMonthByOrderCount.date,
            count: companyTopMonthByOrderCount.count,
            project_name: companyTopMonthByOrderCount.project_name
          }
        };
    }
  }

  public async getByCompanyIdLogsAndFilters(companyId: string, query: CompanyByIdReportsAccessQuery) {
    const company = await this.companiesRepository.findByIdNav(companyId);

    if (!company) {
      throw new NotFoundException(`Company with id = ${companyId} not found`);
    }

    switch (query.event) {
      case 'ORDER':
        return this.logsRepository.findByIdCompanyProjectViewEvent({ ...query, companyId: company.id });

      case 'USER':
        return this.logsRepository.findByIdCompanyLoginEvent({ ...query, companyId: company.id });
    }
  }
}
