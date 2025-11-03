import { Controller, Get, Inject, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { HistoryPurposeFormatter } from '../../helpers/formatters/historyPurpose.formatter';
import { HistoryPurposeService } from '../../services/HistoryPurpose/historyPurpose.service';

@Controller('/corporate/governance/history/purpose')
export class HistoryPurposeController {
  constructor(
    @Inject(HistoryPurposeService)
    private readonly historyPurposeService: HistoryPurposeService,
    @Inject(HistoryPurposeFormatter)
    private readonly historyPurposeFormatter: HistoryPurposeFormatter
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
  ): Promise<any> {
    const { governanceId } = req.params;

    const historyLegalName = await this.historyPurposeService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query['created_at'] ? query['created_at'] : ESortTypes.ASC,
      operatedAt: query['operated_at'] ? query['operated_at'] : ESortTypes.ASC
    });

    return this.historyPurposeFormatter.handleList(historyLegalName);
  }
}
