import { Inject, Injectable } from '@nestjs/common';
import { type IProtocolsRepository, IProtocolsRepositoryToken } from '../storage/repositories';
import type { IProtocolsService } from './IProtocols.service';

@Injectable()
export class ProtocolsService implements IProtocolsService {
  constructor(
    @Inject(IProtocolsRepositoryToken)
    private readonly ProtocolsRepository: IProtocolsRepository
  ) {}

  public async findAll(params: IProtocolsService.Params): Promise<IProtocolsService.Result[]> {
    return this.ProtocolsRepository.findAllByFilters(params);
  }
}
