import { Controller, Get, Inject, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';

import { HistoryAddressFormatter } from '../../helpers/formatters/historyAddress.formatter';
import { HistoryAddressService } from '../../services/HistoryAddress/historyAddress.service';

@Controller('/corporate/governance/history/addresses')
export class HistoryAddressController {
  constructor(
    @Inject(HistoryAddressService)
    private readonly historyAddressService: HistoryAddressService,
    @Inject(HistoryAddressFormatter)
    private readonly historyAddressFormatter: HistoryAddressFormatter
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

    const historyAddress = await this.historyAddressService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query.created_at ?? ESortTypes.ASC,
      operatedAt: query.operated_at ?? ESortTypes.ASC
    });

    return this.historyAddressFormatter.handleList(historyAddress);
  }
}
