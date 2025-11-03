import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { Inject, Injectable } from '@nestjs/common';
import type { IBusinessItemDTO } from 'src/modules/netOffice/dtos';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';

@Injectable()
export class ScopeNetOfficeService {
  constructor(
    @Inject('IScopeRepository')
    private scopeRepository: IScopeRepository,

    @Inject(INetOfficeServiceToken)
    private readonly netOfficeService: INetOfficeService
  ) {}

  public async createScope(item: IBusinessItemDTO, projectId: number): Promise<Scope> {
    const createdDate = item.data ? new Date(item.data) : new Date();

    return this.scopeRepository.create({
      projectId,
      externalId: item.id,
      title: item.produto,
      createdAt: createdDate,
      updatedAt: createdDate
    });
  }

  public async updateScope(scopeId: string, item: IBusinessItemDTO): Promise<Scope> {
    return this.scopeRepository.update(scopeId, { title: item.produto });
  }
}
