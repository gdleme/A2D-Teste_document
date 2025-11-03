/* eslint-disable camelcase */
import {
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import { calculatePercentageIncrease } from '../../helpers/calculatePercentageIncrease';
import type { ILogsRepository } from '../../repositories/LogsRepository/ILogs.repository';
import type {
  ProjectReportsAccessChartQuery,
  ProjectReportsAccessLog,
  ProjectReportsAccessQuery
} from '../../validators/project-reports-access-validator';

@Injectable()
export class ProjectReportsAccessService {
  constructor(
    @Inject('ILogsRepository') private readonly logsRepository: ILogsRepository,
    @Inject('IProjectRepository') private readonly projectRepository: IProjectRepository
  ) {}

  public async getAll(query: ProjectReportsAccessQuery) {
    return this.projectRepository.findAllProjectWithLogs(query);
  }

  public async fetchProjectAccessReports() {
    const [ totalOrders, projectTopMonthByProjectView ] = await Promise.all([
      this.projectRepository.getTotalOrdersAndTasksByCurrentAndPreviousMonth(),
      this.logsRepository.getProjectTopMonthByProjectView()
    ]);

    const percentage = calculatePercentageIncrease(totalOrders.currentMonth, totalOrders.previousMonth);

    return {
      project: {
        percentage: percentage,
        current_month_count: totalOrders.currentMonth,
        previous_month_count: totalOrders.previousMonth,
        current_month_task_count: totalOrders.currentMonthTotalTask
      },
      top_project: projectTopMonthByProjectView && {
        project_name: projectTopMonthByProjectView.projectName,
        current_month_count: projectTopMonthByProjectView.currentMonthCount,
        total_project_view_count: projectTopMonthByProjectView.totalProjectViewCount
      }
    };
  }

  public async getChart(query: ProjectReportsAccessChartQuery) {
    const [ chart, projectTopMonthByProjectViewCount, projectTopDayByProjectViewCount ] = await Promise.all([
      this.logsRepository.getLogCountsByPeriod({ ...query, event: 'PROJECT_VIEW' }),
      this.logsRepository.getProjectTopMonthByProjectViewCount(),
      this.logsRepository.getProjectTopDayByProjectViewCount()
    ]);

    return {
      chart,
      day: projectTopDayByProjectViewCount && {
        date: projectTopDayByProjectViewCount.date,
        count: projectTopDayByProjectViewCount.count
      },
      month: projectTopMonthByProjectViewCount && {
        month: projectTopMonthByProjectViewCount.month,
        count: projectTopMonthByProjectViewCount.count
      }
    };
  }

  public async findByProjectIdProjectAccessReports(projectId: string) {
    const project = await this.projectRepository.findByIdNavWithCompany(projectId);

    if (!project) {
      throw new NotFoundException(`Project with id = ${projectId} not found`);
    }

    const [ count, userName ] = await Promise.all([
      this.logsRepository.findByProjectIdProjectViewEventCount(project.id),
      this.logsRepository.findByProjectIdMostProjectView(project.id)
    ]);

    return {
      id: project.idNav,
      total_access: count,
      title: project.title,
      most_accessed_user_name: userName,
      company_name: project.company.name,
      created_at: project.createdAt,
      updated_at: project.updatedAt
    };
  }

  public async findByProjectIdLogs(projectId: string, query: ProjectReportsAccessLog) {
    const project = await this.projectRepository.findByIdNav(projectId);

    if (!project) {
      throw new NotFoundException(`Project with id = ${projectId} not found`);
    }

    return this.logsRepository.getUserAccessDataByProjectId({ ...query, projectId: project.id });
  }

  public async getByProjectIdChart(projectId: string, query: ProjectReportsAccessChartQuery) {
    const project = await this.projectRepository.findByIdNav(projectId);

    if (!project) {
      throw new NotFoundException(`Project with id = ${projectId} not found`);
    }

    const [ chart, projectTopMonthByProjectViewCount, projectTopDayByProjectViewCount ] = await Promise.all([
      this.logsRepository.getProjectLogCountsByPeriod({ ...query, projectId: project.id }),
      this.logsRepository.getProjectTopMonthByProjectViewCount(project.id),
      this.logsRepository.getProjectTopDayByProjectViewCount(project.id)
    ]);

    return {
      chart,
      day: projectTopDayByProjectViewCount && {
        date: projectTopDayByProjectViewCount.date,
        count: projectTopDayByProjectViewCount.count
      },
      month: projectTopMonthByProjectViewCount && {
        month: projectTopMonthByProjectViewCount.month,
        count: projectTopMonthByProjectViewCount.count
      }
    };
  }
}
