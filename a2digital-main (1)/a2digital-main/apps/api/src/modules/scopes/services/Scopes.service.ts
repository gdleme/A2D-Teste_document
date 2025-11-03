import { Inject, Injectable } from '@nestjs/common';
import type { IScopeRepository } from '../repositories/IScopeRepository';
import type { IScopesService } from './IScopes.service';

@Injectable()
export class ScopesService implements IScopesService {
  constructor(
    @Inject('IScopeRepository')
    private readonly scopeRepository: IScopeRepository
  ) {}

  public async findAll(params: IScopesService.FindAllParams): Promise<IScopesService.Result[]> {
    const scopes = await this.scopeRepository.findAllByFilters(params);

    return scopes;
  }
}
