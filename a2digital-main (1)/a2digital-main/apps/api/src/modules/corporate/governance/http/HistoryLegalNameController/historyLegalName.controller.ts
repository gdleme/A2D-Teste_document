import { Controller, Get, Inject, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { HistoryLegalNameFormatter } from '../../helpers/formatters/historyLegalName.formatter';
import { HistoryLegalNameService } from '../../services/HistoryLegalName/historyLegalName.service';

@Controller('/corporate/governance/history/legal-names')
export class HistoryLegalNameController {
  constructor(
    @Inject(HistoryLegalNameService)
    private readonly historyLegalNameService: HistoryLegalNameService,
    @Inject(HistoryLegalNameFormatter)
    private readonly historyLegalNameFormatter: HistoryLegalNameFormatter
  ) {}

  @Get(':governanceId')
  public async findAll(
    @Query()
    query: {
      search?: string;
      operated_at?: ESortTypes;
      created_at?: ESortTypes;
    },
    @Req() req: Request
  ) {
    const { governanceId } = req.params;

    const historyLegalName = await this.historyLegalNameService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query['created_at'] ? query['created_at'] : ESortTypes.ASC,
      operatedAt: query['operated_at'] ? query['operated_at'] : ESortTypes.ASC
    });

    return this.historyLegalNameFormatter.handleList(historyLegalName);
  }
}
