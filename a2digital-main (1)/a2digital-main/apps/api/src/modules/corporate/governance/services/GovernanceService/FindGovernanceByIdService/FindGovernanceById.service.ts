import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IFindGovernanceByIdService } from './IFindGovernanceById.service';

@Injectable()
export class FindGovernanceByIdService implements IFindGovernanceByIdService {
  constructor(@Inject('IGovernancesRepository') private readonly governancesRepository: IGovernancesRepository) {}

  public async execute(params: IFindGovernanceByIdService.Params): Promise<IFindGovernanceByIdService.Result> {
    const governance = await this.governancesRepository.findById(params.id, { companyType: false, owner: false, city: false });

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${params.id} not found`);
    }

    return governance;
  }
}
