import type { ICreateScopeDTO, IUpdateScopeDTO } from 'src/modules/scopes/dtos';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import type { IFindAllScopesByFiltersDTO } from '../../dtos/IFindAllScopesByFilters.dto';
import type { IScopeRepository } from '../IScopeRepository';

export class FakeScopeRepository implements IScopeRepository {
  private scopes: Scope[] = [];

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

  public async findByExternalId(externalId: string): Promise<Scope | null> {
    const scopes = this.scopes.find((scope) => scope.externalId === externalId);

    return scopes || null;
  }

  public async findById(scopeId: number): Promise<Scope | null> {
    return this.scopes.find((scope) => scope.id === scopeId) || null;
  }

  public async findByProjectId(projectId: number): Promise<Scope[]> {
    return this.scopes.filter((scope) => scope.projectId === projectId);
  }

  async update(scopeId: string, data: IUpdateScopeDTO): Promise<Scope> {
    const findIndex = this.scopes.findIndex((findScope) => findScope.idNav === scopeId);

    if (findIndex < 0) return null;

    this.scopes[findIndex] = Object.assign(this.scopes[findIndex], data);

    return this.scopes[findIndex];
  }

  public async findAllBySearch(title: string): Promise<Scope[]> {
    return this.scopes.filter((scope) => scope.title.includes(title));
  }

  public async findAllByFilters(_params: IFindAllScopesByFiltersDTO): Promise<Scope[]> {
    throw new Error('Method not implemented.');
  }
}
