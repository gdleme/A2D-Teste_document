import { ProjectStatus } from 'database';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { DashboardCustomerTaskDTO } from 'src/modules/dashboard/dtos/DashboardCustomer.dto';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';
import type { ICreateTaskDTO, IUpdateTaskDTO } from 'src/modules/tasks/dtos';
import type { IFindAllTasksByFiltersDTO } from 'src/modules/tasks/dtos/IFindAllTasksByFilters.dto';
import type { IFindByProjectIdAndFiltersDTO } from 'src/modules/tasks/dtos/IFindByProjectIdAndFilters.dto';
import type { Task } from 'src/modules/tasks/entities/Task';
import type { IUserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/IUserProjects.repository';
import type { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import type { ITaskRepository } from '../ITaskRepository';

export class FakeTaskRepository implements ITaskRepository {
  constructor(
    private usersRepository: FakeUsersRepository,
    private companiesRepository: ICompaniesRepository,
    private scopesRepository: IScopeRepository,
    private projectsRepository: IProjectRepository,
    private userProjectsRepository: IUserProjectsRepository
  ) {}

  private tasks: Task[] = [];

  public async findByExternalId(id: string): Promise<Task | null> {
    return this.tasks.find((task) => task.externalId === id);
  }

  public async findByIdNav(idNav: string): Promise<Task | null> {
    const task = this.tasks.find((task) => task.idNav === idNav) || null;

    if (!task) {
      return null;
    }

    if (!task.assignedTo) {
      return task;
    }

    const assignedUser = await this.usersRepository.findUserByIdNumber(task.assignedTo);

    return Object.assign(task, { assignedUser });
  }

  public async findById(id: number): Promise<Task | null> {
    return this.tasks.find((task) => task.id === id) || null;
  }

  public async create(data: ICreateTaskDTO): Promise<Task> {
    const task: Task = {
      id: this.tasks.length + 1,
      idNav: (this.tasks.length + 1).toString(),
      scopeId: data.scopeId,
      externalId: data.externalId,
      title: data.title,
      description: data.description,
      status: data.status,
      assignedTo: data.assignedTo,
      operationalTicket: data.operationalTicket,
      protocol: data.protocol,
      institutionId: data.institutionId,
      protocoled: data.protocoled,
      parentTaskId: data.parentTaskId,
      estimatedAt: data.estimatedAt ? data.estimatedAt : null,
      stepFlow: data.stepFlow ? data.stepFlow : ProjectStatus.OPENING,
      serviceTitle: data.serviceTitle,
      serviceCity: data.serviceCity,
      serviceUF: data.serviceUF,
      createdAt: data.createdAt ? data.createdAt : new Date(),
      updatedAt: data.updatedAt ? data.updatedAt : new Date()
    };

    this.tasks.push(task);

    return task;
  }

  public async findByScopeId(scopeId: number): Promise<Task[]> {
    return this.tasks.filter((task) => task.scopeId === scopeId);
  }

  public async findAll(): Promise<Task[]> {
    return this.tasks;
  }

  async update(taskId: string, data: IUpdateTaskDTO): Promise<Task> {
    const findIndex = this.tasks.findIndex((findTask) => findTask.idNav === taskId);

    if (findIndex < 0) return null;

    this.tasks[findIndex] = Object.assign(this.tasks[findIndex], data);

    return this.tasks[findIndex];
  }

  async findAllByCompanyIdAndUserId(companyId: string): Promise<DashboardCustomerTaskDTO[]> {
    const tasks = [];
    const company = await this.companiesRepository.findByIdNav(companyId);
    const projects = await this.projectsRepository.findByCompanyId(company.id);

    for await (const project of projects) {
      const scopes = await this.scopesRepository.findByProjectId(project.id);

      for await (const scope of scopes) {
        const tasksFromScope = this.tasks.filter((task) => task.scopeId === scope.id);

        for await (const taskFromScope of tasksFromScope) {
          tasks.push(Object.assign({ ...taskFromScope }, { scope: { ...scope } }));
        }
      }
    }

    return tasks;
  }

  async findBySearch(search: string): Promise<Task[]> {
    return this.tasks.filter(
      (item) => item.description === search || item.operationalTicket === search
    );
  }

  public async findAllByFilters(_params: IFindAllTasksByFiltersDTO): Promise<Task[]> {
    throw new Error('Method not implemented.');
  }

  public async findByProjectIdAndFilters(_params: IFindByProjectIdAndFiltersDTO): Promise<Task[]> {
    throw new Error('Method not implemented.');
  }
}
