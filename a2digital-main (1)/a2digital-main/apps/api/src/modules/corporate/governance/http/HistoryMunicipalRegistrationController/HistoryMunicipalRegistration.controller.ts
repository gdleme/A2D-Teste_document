import { Controller, Get, Inject, Param, Query } from '@nestjs/common';

import { HistoryMunicipalRegistrationFormatter } from '../../helpers/formatters/historyMunicipalRegistration.formatter';
import {
  type IListByGovernanceIdHistoryMunicipalRegistrationService,
  IListByGovernanceIdHistoryMunicipalRegistrationServiceToken
} from '../../services/HistoryMunicipalRegistration/ListByGovernanceIdHistoryMunicipalRegistration';
import type { ListByGovernanceIdHistoryMunicipalRegistrationValidator } from '../../validators/governance.validator';

@Controller('/corporate/governance/history/municipal-registrations')
export class HistoryMunicipalRegistrationController {
  constructor(
    @Inject(IListByGovernanceIdHistoryMunicipalRegistrationServiceToken)
    private readonly listByGovernanceIdHistoryMunicipalRegistrationService: IListByGovernanceIdHistoryMunicipalRegistrationService,

    @Inject(HistoryMunicipalRegistrationFormatter)
    private readonly historyMunicipalRegistrationFormatter: HistoryMunicipalRegistrationFormatter
  ) {}

  @Get(':governanceId')
  public async listByGovernanceId(
    @Param('governanceId') governanceId: string,
    @Query() query: ListByGovernanceIdHistoryMunicipalRegistrationValidator
  ) {
    const historyMunicipalRegistrations =
      await this.listByGovernanceIdHistoryMunicipalRegistrationService.execute({
        governanceId,
        search: query.search,
        sortBy: query['sort_by'],
        orderBy: query['order_by']
      });

    return this.historyMunicipalRegistrationFormatter.handleList(historyMunicipalRegistrations);
  }
}
