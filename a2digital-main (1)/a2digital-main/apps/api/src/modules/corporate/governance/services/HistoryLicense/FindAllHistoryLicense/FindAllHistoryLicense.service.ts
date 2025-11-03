import {
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryLicensesRepository } from '../../../repositories/HistoryLicenseRepository/historyLicense.repository.interface';
import type { IFindAllHistoryLicenseService } from './IFindAllHistoryLicense.service';

@Injectable()

export class FindAllHistoryLicenseService implements IFindAllHistoryLicenseService {
  constructor(
    @Inject('IHistoryLicensesRepository')
    private historyLicensesRepository: IHistoryLicensesRepository,

    @Inject('IGovernancesRepository')
    private governancesRepository: IGovernancesRepository
  ) {}
  public async execute(params: IFindAllHistoryLicenseService.Params): Promise<IFindAllHistoryLicenseService.Result> {
    const { createdAt,governanceId,operatedAt,search } = params;
    const governance = await this.governancesRepository.findById(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    return this.historyLicensesRepository.listByGovernanceId({
      governanceId: governance.id,
      search,
      operatedAt,
      createdAt
    });
  }
}
