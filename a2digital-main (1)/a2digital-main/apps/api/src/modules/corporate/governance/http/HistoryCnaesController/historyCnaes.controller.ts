import { Controller, Get, Inject, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { HistoryCnaesFormatter } from '../../helpers/formatters/historyCnaes.formatter';
import { HistoryCnaesService } from '../../services/HistoryCnaes/historyCnaes.service';

@Controller('/corporate/governance/history/cnaes')
export class HistoryCnaesController {
  constructor(
    @Inject(HistoryCnaesService)
    private readonly historyCnaesService: HistoryCnaesService,
    @Inject(HistoryCnaesFormatter)
    private readonly historyCnaesFormatter: HistoryCnaesFormatter
  ) {}

  @Get(':governanceId')
  public async findAll(
    @Query()
    query: {
      search?: string;
      created_at?: ESortTypes;
      operated_at?: ESortTypes;
    },
    @Req() req: Request
  ): Promise<any[]> {
    const { governanceId } = req.params;

    const historyCnae = await this.historyCnaesService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query['created_at'] ? query['created_at'] : ESortTypes.ASC,
      operatedAt: query['operated_at'] ? query['operated_at'] : ESortTypes.ASC
    });

    return this.historyCnaesFormatter.handleList(historyCnae);
  }
}
