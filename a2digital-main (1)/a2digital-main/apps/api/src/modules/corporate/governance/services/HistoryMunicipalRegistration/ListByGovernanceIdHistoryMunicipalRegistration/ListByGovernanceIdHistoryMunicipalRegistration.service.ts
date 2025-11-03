import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import {
  type IHistoryMunicipalRegistrationsRepository,
  IHistoryMunicipalRegistrationsRepositoryToken
} from '../../../repositories/HistoryMunicipalRegistrationRepository';
import type { IListByGovernanceIdHistoryMunicipalRegistrationService } from './IListByGovernanceIdHistoryMunicipalRegistration.service';

@Injectable()
export class ListByGovernanceIdHistoryMunicipalRegistrationService implements IListByGovernanceIdHistoryMunicipalRegistrationService {
  constructor(
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,
    @Inject(IHistoryMunicipalRegistrationsRepositoryToken)
    private readonly historyMunicipalRegistrationsRepository: IHistoryMunicipalRegistrationsRepository
  ) {}
  public async execute(
    params: IListByGovernanceIdHistoryMunicipalRegistrationService.Params
  ): Promise<IListByGovernanceIdHistoryMunicipalRegistrationService.Result> {
    const governance = await this.governancesRepository.findById(params.governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${params.governanceId} not found`);
    }

    return this.historyMunicipalRegistrationsRepository.listByGovernanceId({
      search: params.search,
      sortBy: params.sortBy,
      orderBy: params.orderBy,
      governanceId: governance.id
    });
  }
}
