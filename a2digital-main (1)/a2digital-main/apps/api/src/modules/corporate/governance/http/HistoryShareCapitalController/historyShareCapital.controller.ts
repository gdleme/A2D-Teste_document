import { Controller, Get, Inject, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { HistoryShareCapitalFormatter } from '../../helpers/formatters/historyShareCapital.formatter';
import { HistoryShareCapitalService } from '../../services/HistoryShareCapital/historyShareCapital.service';

@Controller('/corporate/governance/history/share-capital')
export class HistoryShareCapitalController {
  constructor(
    @Inject(HistoryShareCapitalService)
    private readonly historyShareCapitalService: HistoryShareCapitalService,
    @Inject(HistoryShareCapitalFormatter)
    private readonly historyShareCapitalFormatter: HistoryShareCapitalFormatter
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

    const historyShareCapital = await this.historyShareCapitalService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query['created_at'] ? query['created_at'] : ESortTypes.ASC,
      operatedAt: query['operated_at'] ? query['operated_at'] : ESortTypes.ASC
    });

    return this.historyShareCapitalFormatter.handleList(historyShareCapital);
  }
}
