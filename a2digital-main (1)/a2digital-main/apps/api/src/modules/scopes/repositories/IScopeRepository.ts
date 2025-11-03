import type { ICreateScopeDTO, IUpdateScopeDTO } from '../dtos';
import type { IFindAllScopesByFiltersDTO } from '../dtos/IFindAllScopesByFilters.dto';
import type { Scope } from '../entities/Scope';

export interface IScopeRepository {
  create(data: ICreateScopeDTO): Promise<Scope>;
  findByExternalId(externalId: string): Promise<Scope | null>;
  findById(scopeId: number): Promise<Scope | null>;
  findByProjectId(projectId: number): Promise<Scope[]>;
  update(scopeId: string, data: IUpdateScopeDTO): Promise<Scope>;
  findAllBySearch(title: string): Promise<Scope[]>;
  findAllByFilters(params: IFindAllScopesByFiltersDTO): Promise<Scope[]>;
}
