import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatuses, UserProjectRole, UserTypes } from 'database';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { ICompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';

import type { ClientProxy } from '@nestjs/microservices';
import { endOfYear, startOfYear } from 'date-fns';
import type { Report } from 'src/modules/reports/entities/Report.entity';
import {
  type IReportsRepository,
  IReportsRepositoryToken
} from 'src/modules/reports/storage/repositories/ReportsRepository/IReports.repository';
import type { Task } from 'src/modules/tasks/entities/Task';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import type { IUserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/IUserProjects.repository';
import type { ListProjectByIdFilters } from '../dtos';
import type { ICreateProjectDepartmentDTO } from '../dtos/ICreateProjectDepartment.dto';
import type { ICreateUserProjectRequestDTO } from '../dtos/ICreateUserProject.dto';
import type { Project } from '../entities/Project';
import type { IProjectRepository } from '../repositories/IProjectRepository';
import type { IProjectService } from './project.interface';

@Injectable()
export class ProjectService implements IProjectService {
  constructor(
    @Inject('IProjectRepository')
    private projectsRepository: IProjectRepository,

    @Inject('IUsersRepository')
    private usersRepository: IUsersRepository,

    @Inject('ICompanyDepartmentsRepository')
    private companyDepartmentsRepository: ICompanyDepartmentsRepository,

    @Inject('IUserProjectsRepository')
    private readonly userProjectsRepository: IUserProjectsRepository,

    @Inject(IReportsRepositoryToken)
    private readonly reportsRepository: IReportsRepository,

    @Inject('ITaskRepository')
    private readonly taskRepository: ITaskRepository,

    @Inject('NOTIFICATIONS_SERVICE')
    private client: ClientProxy
  ) {}

  public async listAll(filters: IProjectService.ListAllParams) {
    return this.projectsRepository.findAll(filters);
  }

  public async findById({ projectId, user }: IProjectService.FindProjectByIdParams) {
    const project = await this.projectsRepository.findByIdAndUserId(projectId, user);

    if (!project) {
      throw new NotFoundException(`Project with id = ${projectId} not found`);
    }

    return project;
  }

  public async assignUserToProject(data: ICreateUserProjectRequestDTO) {
    const project = await this.projectsRepository.findByIdNav(data.projectId);

    if (!project) {
      throw new NotFoundException(`Project with id = ${data.projectId} not found`);
    }

    const users = await this.usersRepository.findUsersByIds(data.userIds);

    const projectUnassociatedUsers = users.filter(
      (user) => !project.userProjects.find((item) => item.userId === user.id)
    );
    const userProjectsData = projectUnassociatedUsers.map((user) => ({
      projectId: project.id,
      userId: user.id,
      role: UserProjectRole.ADMIN
    }));

    await this.projectsRepository.associateUserWithProject(userProjectsData);

    return { ...project, users: projectUnassociatedUsers };
  }

  public async assignDepartmentToProject(data: ICreateProjectDepartmentDTO) {
    const project = await this.projectsRepository.findByIdNav(data.projectId);

    if (!project) {
      throw new NotFoundException(`Project with id = ${data.projectId} not found`);
    }

    const errors: { message: string }[] = [];
    const companyDepartments: CompanyDepartment[] = [];

    for await (const departmentId of data.departmentIds) {
      const companyDepartment = await this.companyDepartmentsRepository.findByIdNav(departmentId);

      if (companyDepartment) {
        const companyDepartmentProject =
          await this.companyDepartmentsRepository.associateDepartmentWithProject(
            project.id,
            companyDepartment.id
          );

        companyDepartments.push(companyDepartmentProject.companyDepartment);
      } else {
        errors.push({ message: `Company department with id = ${departmentId} not found` });
      }
    }

    const result = {
      project: { ...project, departments: companyDepartments },
      failedAssociates: errors
    };

    return result;
  }

  public async listProjectUsers(id: string) {
    const project = await this.projectsRepository.findByIdNav(id);

    if (!project) {
      throw new NotFoundException(`Project with id = ${id} not found`);
    }

    return this.userProjectsRepository.findByProjectId(project.id);
  }

  public async updateUserProject(params: IProjectService.UpdateUserProject): Promise<void> {
    const project = await this.projectsRepository.findByIdNav(params.projectId);

    if (!project) {
      throw new NotFoundException(`Project with id = ${params.projectId} not found`);
    }

    const user = await this.usersRepository.findUserById(params.userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${params.userId} not found`);
    }

    return this.userProjectsRepository.update({
      userId: user.id,
      role: params.role,
      projectId: project.id,
      canGenerateReports: params.canGenerateReports
    });
  }

  public async shareProjectById(params: IProjectService.ShareProjectByIdParams): Promise<void> {
    const project = await this.projectsRepository.findByIdNav(params.id);

    if (!project) {
      throw new NotFoundException(`Project with id = ${params.id} not found`);
    }

    let user = await this.usersRepository.findUserByEmail(params.email);

    if (!user) {
      user = await this.usersRepository.create({
        name: params.name,
        email: params.email,
        companyId: undefined,
        type: UserTypes.CUSTOMER,
        role: params.projectRole
      });
    }

    if (user.name !== params.name) {
      await this.usersRepository.update(user.idNav, { name: params.name });
    }

    const userProject = await this.userProjectsRepository.findByProjectIdAndUserId(
      project.id,
      user.id
    );

    if (userProject) {
      throw new ConflictException(
        `User with email ${user.email} is already assigned to this project.`
      );
    }

    await this.userProjectsRepository.create([
      {
        userId: user.id,
        projectId: project.id,
        role: params.projectRole
      }
    ]);

    this.client.emit('projectSharedByUser', {
      email: user.email,
      message: params.message,
      projectId: project.idNav,
      projectName: project.title
    });
  }

  public async deleteUserProject(params: IProjectService.DeleteUserProjectParams): Promise<void> {
    const user = await this.usersRepository.findUserById(params.userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${params.userId} not found`);
    }

    const project = await this.projectsRepository.findByIdNav(params.projectId);

    if (!project) {
      throw new NotFoundException(`Project with id = ${params.projectId} not found`);
    }

    return this.userProjectsRepository.deleteByProjectIdAndUserId(project.id, user.id);
  }

  public async listProjectReports(id: string): Promise<{ project: Project; reports: Report[] }> {
    const project = await this.projectsRepository.findByIdNav(id);

    if (!project) throw new NotFoundException(`Project with id = ${id} not found`);

    const reports = await this.reportsRepository.findByProjectId(project.id);

    return { project, reports };
  }

  public async getProjectDashboard(params: IProjectService.GetProjectDashboardParams) {
    const currentDate = new Date();
    const endAt = params.endAt || endOfYear(currentDate);
    const startAt = params.startAt || startOfYear(currentDate);

    const project = await this.projectsRepository.findByIdNav(params.projectId);

    if (!project) throw new NotFoundException(`Project with id = ${params.projectId} not found`);

    const [tasks, tasksByStates, tasksByDate] = await Promise.all([
      this.taskRepository.findByProjectIdAndFilters({
        endAt: params.endAt,
        projectId: project.id,
        startAt: params.startAt,
        serviceUF: params.serviceUF
      }),
      this.taskRepository.findByProjectIdAndFilters({
        endAt: params.endAt,
        projectId: project.id,
        startAt: params.startAt,
        serviceUF: params.serviceUF
      }),
      this.taskRepository.findByProjectIdAndFilters({
        endAt: endAt,
        startAt: startAt,
        projectId: project.id,
        serviceUF: params.serviceUF
      })
    ]);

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
