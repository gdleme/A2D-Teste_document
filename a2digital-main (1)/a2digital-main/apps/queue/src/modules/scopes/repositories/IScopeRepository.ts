import type { ICreateScopeDTO, IUpdateScopeDTO } from '../dtos';
import type { Scope } from '../entities/Scope';

export interface IScopeRepository {
  create(data: ICreateScopeDTO): Promise<Scope>;
  findAll(): Promise<Pick<Scope, 'idNav' | 'title' | 'externalId' | 'project'>[] | []>;
  findByExternalId(externalId: string): Promise<Scope | null>;
  update(scopeId: string, data: IUpdateScopeDTO): Promise<Scope>;
  findAllByProject(projectId: number): Promise<Scope[]>;
  findById(scopeId: number): Promise<Scope | null>;
}
