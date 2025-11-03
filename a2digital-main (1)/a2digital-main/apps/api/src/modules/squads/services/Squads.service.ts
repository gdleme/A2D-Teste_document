import { Inject, Injectable } from '@nestjs/common';
import { type ISquadsRepository, ISquadsRepositoryToken } from '../storage/repositories';
import type { ISquadsService } from './ISquads.service';

@Injectable()
export class SquadsService implements ISquadsService {
  constructor(
    @Inject(ISquadsRepositoryToken)
    private readonly squadsRepository: ISquadsRepository
  ) {}
  public async findAll(params: ISquadsService.FindAllParams): Promise<ISquadsService.Result[]> {
    return this.squadsRepository.findAllByFilters(params);
  }
}
