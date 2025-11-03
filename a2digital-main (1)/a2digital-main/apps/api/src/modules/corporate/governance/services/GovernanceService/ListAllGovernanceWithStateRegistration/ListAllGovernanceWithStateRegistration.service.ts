import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';

import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IListAllGovernanceWithStateRegistrationService } from './IListAllGovernanceWithStateRegistration.service';

@Injectable()
export class ListAllGovernanceWithStateRegistrationService implements IListAllGovernanceWithStateRegistrationService {
  constructor(
    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository
  ) {}

  public async execute(
    params: IListAllGovernanceWithStateRegistrationService.Params
  ): Promise<IListAllGovernanceWithStateRegistrationService.Result> {
    const { companyId, search, sortBy, sortOrder, status } = params;

    let company = null;

    if (companyId) {
      company = await this.companiesRepository.findByIdNav(companyId);

      if (!company) {
        if (!company) {
          throw new NotFoundException(`Company with id = ${companyId} not found`);
        }
      }
    }

    return this.governancesRepository.listAllWithHistoryStateRegistration({ companyId: company?.id, search, sortBy, sortOrder, status });
  }
}
