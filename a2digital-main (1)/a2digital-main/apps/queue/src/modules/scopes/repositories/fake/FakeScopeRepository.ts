import { Inject } from '@nestjs/common';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { ICreateScopeDTO, IUpdateScopeDTO } from 'src/modules/scopes/dtos';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import type { IScopeRepository } from '../IScopeRepository';

export class FakeScopeRepository implements IScopeRepository {
  constructor(
    @Inject('IProjectsRepository')
    private projectRepository: IProjectRepository,
    @Inject('ITaskRepository')
    private taskRepository: ITaskRepository
  ) {}

  private scopes: Scope[] = [];

  public async findAllByProject(projectId: number): Promise<Scope[]> {
    const scopes = this.scopes.filter((scope) => scope.projectId === projectId);

    if (scopes.length !== 0) {
      for (let i = 0; i < scopes.length; i++) {
        const scope = scopes[i];

        const tasks = await this.taskRepository.findByScopeId(scope.id);

        scopes[i] = Object.assign(scopes[i], { tasks: tasks });
      }
    }

    return scopes;
  }

  public async create(data: ICreateScopeDTO): Promise<Scope> {
    const currentDate = new Date();

    const scope: Scope = {
      id: this.scopes.length + 1,
      idNav: (this.scopes.length + 1).toString(),
      title: data.title,
      externalId: data.externalId,
      projectId: data.projectId,
      createdAt: data.createdAt ? data.createdAt : currentDate,
      updatedAt: data.updatedAt ? data.updatedAt : currentDate
    };

    this.scopes.push(scope);

    return scope;
  }

  public async findAll(): Promise<Pick<Scope, 'idNav' | 'title' | 'externalId' | 'project'>[] | []> {
    const scopePromises = this.scopes.map(async (scope) => ({
      idNav: scope.idNav,
      title: scope.title,
      externalId: scope.externalId,
      project: await this.projectRepository.findById(scope.projectId)
    }));

    const scopes = await Promise.all(scopePromises);

    return scopes;
  }

  public async findByExternalId(externalId: string): Promise<Scope | null> {
    const scope = this.scopes.find((scope) => scope.externalId === externalId);

    if (!scope) {
      return null;
    }

    const project = await this.projectRepository.findById(scope.projectId);

    return Object.assign({ ...scope }, { project: project });
  }

  async update(scopeId: string, data: IUpdateScopeDTO): Promise<Scope> {
    const findIndex = this.scopes.findIndex((findScope) => findScope.idNav === scopeId);

    if (findIndex < 0) return null;

    this.scopes[findIndex] = Object.assign(this.scopes[findIndex], data);

    return this.scopes[findIndex];
  }

  async findById(scopeId: number): Promise<Scope | null> {
    const scope = this.scopes.find((scope) => scope.id === scopeId);

    if (!scope) {
      return null;
    }

    const project = await this.projectRepository.findById(scope.projectId);

    return Object.assign({ ...scope }, { project: project });
  }
}
