import { Inject, Injectable } from '@nestjs/common';
import { ProjectStatus, type Task, TaskStatuses } from 'database';
import { endOfYear, startOfYear } from 'date-fns';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IGovernancesRepository } from 'src/modules/corporate/governance/repositories/GovernancesRepository/governance.repository.interface';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import {
  type IProjectService,
  IProjectServiceToken
} from 'src/modules/projects/services/project.interface';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type { IHistoryLicensesRepository } from '../../corporate/governance/repositories/HistoryLicenseRepository/historyLicense.repository.interface';
import type { IDashboardService } from './dashboard.interface';

@Injectable()
export class DashboardService implements IDashboardService {
  constructor(
    @Inject('IUsersRepository') private readonly usersRepository: IUsersRepository,
    @Inject('IProjectRepository') private readonly projectRepository: IProjectRepository,
    @Inject('ITaskRepository') private readonly taskRepository: ITaskRepository,
    @Inject('ICompaniesRepository') private readonly companiesRepository: ICompaniesRepository,
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,
    @Inject('IHistoryLicensesRepository')
    private readonly historyLicensesRepository: IHistoryLicensesRepository,

    @Inject(IProjectServiceToken)
    private projectService: IProjectService
  ) {}

  public async dashboardA2() {
    const [users, projects, tasks, companies, governances] = await Promise.all([
      this.usersRepository.findAll(),
      this.projectRepository.findAllWithComercialTicketNumber(),
      this.taskRepository.findAll(),
      this.companiesRepository.findAll({ companyIds: [] }),
      this.governancesRepository.listAll()
    ]);

    const open = tasks.filter((item) => item.status === TaskStatuses.OPEN).length;
    const inProgress = tasks.filter((item) => item.status === TaskStatuses.IN_PROGRESS).length;
    const completed = tasks.filter((item) => item.status === TaskStatuses.CLOSED).length;

    return {
      users: {
        total_users: users.length,
        active_users: users.filter((user) => user.deletedAt === null).length,
        inactive_users: users.filter((user) => user.deletedAt !== null).length
      },
      governances: {
        total_governances: governances.length,
        active_governances: governances.filter(
          (governance) => governance.cnpjStatus?.title === 'ACTIVE'
        ).length,
        inactive_governances: governances.filter(
          (governance) => governance.cnpjStatus?.title !== 'ACTIVE'
        ).length
      },
      projects: projects.length,
      companies: companies.filter((company) => company.netofficeIntegration).length,
      task: {
        open,
        inProgress,
        completed
      }
    };
  }

  public async dashboardCustomer(params: IDashboardService.CustomerDashboardParams) {
    const { companyId = '', user } = params;

    const projects = await this.projectRepository.findAll(
      {
        page: 1,
        user: user,
        per: 9999999999,
        companyId: companyId
      },
      {
        idNav: true,
        status: true,
        company: { select: { id: true } },
        scopes: { select: { tasks: { select: { status: true } } } }
      }
    );

    const companyIds = projects.reduce<number[]>((acc, project) => {
      if (!acc.includes(project.company.id)) {
        acc.push(project.company.id);
      }
      return acc;
    }, []);

    const currentDate = new Date();
    const endAt = params.endAt || endOfYear(currentDate);
    const startAt = params.startAt || startOfYear(currentDate);

    const [tasks, tasksByStates, tasksByDate] = await Promise.all([
      this.taskRepository.findByProjectIdAndFilters({
        endAt: params.endAt,
        startAt: params.startAt,
        serviceUF: params.serviceUF,
        projectIds: projects.map((project) => project.idNav)
      }),
      this.taskRepository.findByProjectIdAndFilters({
        endAt: params.endAt,
        startAt: params.startAt,
        serviceUF: params.serviceUF,
        projectIds: projects.map((project) => project.idNav)
      }),
      this.taskRepository.findByProjectIdAndFilters({
        endAt: endAt,
        startAt: startAt,
        serviceUF: params.serviceUF,
        projectIds: projects.map((project) => project.idNav)
      })
    ]);

    const { opening, inProgressProject, conclusion } = projects.reduce(
      (acc, project) => {
        switch (project.status) {
          case ProjectStatus.OPENING:
            acc.opening++;
            break;
          case ProjectStatus.ELABORATION:
            acc.inProgressProject++;
            break;
          case ProjectStatus.CONCLUSION:
            acc.conclusion++;
            break;
        }
        return acc;
      },
      { opening: 0, inProgressProject: 0, conclusion: 0 }
    );

    const countTasksByStatus = (tasks: Partial<Task>[]) => {
      return tasks.reduce(
        (acc, task) => {
          const key = Object.entries(TaskStatuses).find(([_, value]) => value === task.status)?.[0];
          if (key) acc[key] = (acc[key] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );
    };

    const buildStatusWithPercentage = (tasks: Partial<Task>[]) => {
      const counts = countTasksByStatus(tasks);
      const total = tasks.length;
      return {
        ...Object.fromEntries(
          Object.keys(TaskStatuses).map((key) => [key.toLowerCase(), counts[key] || 0])
        ),
        ...Object.fromEntries(
          Object.keys(TaskStatuses).map((key) => [
            `${key.toLowerCase()}_percentage`,
            total > 0 ? this.calculatePercentage(total, counts[key] || 0) : 0
          ])
        ),
        total_tasks: total
      };
    };

    const countTasksByServiceUF = (tasks: Partial<Task>[]) => {
      const counts = tasks.reduce(
        (acc, task) => {
          const uf = task.serviceUF || 'N/A';
          acc[uf] = (acc[uf] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );

      return Object.entries(counts)
        .map(([id, value]) => ({ id, value }))
        .sort((a, b) => a.id.localeCompare(b.id));
    };

    return {
      count_projects: projects.length,
      count_companies: companyIds.length,
      project_status: {
        opening: opening || 0,
        conclusion: conclusion || 0,
        in_progress: inProgressProject || 0
      },
      task_status: buildStatusWithPercentage(tasks),
      tasks_by_date: buildStatusWithPercentage(tasksByDate),
      tasks_by_service_uf: countTasksByServiceUF(tasksByStates),
      tasks_by_service_uf_status: buildStatusWithPercentage(tasksByStates)
    };
  }

  private calculatePercentage(total: number, value: number): number {
    return Number(Number(total > 0 ? (value / total) * 100 : 0).toFixed(0));
  }
}
