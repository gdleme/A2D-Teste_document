import { Controller, Get, Inject, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { HistoryManagementFormatter } from '../../helpers/formatters/historyManagement.formatter';
import { HistoryManagementService } from '../../services/HistoryManagement/historyManagement.service';

@Controller('/corporate/governance/history/management')
export class HistoryManagementController {
  constructor(
    @Inject(HistoryManagementService)
    private readonly historyManagementService: HistoryManagementService,
    @Inject(HistoryManagementFormatter)
    private readonly historyManagementFormatter: HistoryManagementFormatter
  ) {}

  @Get(':governanceId')
  public async findAll(
    @Query()
    query: {
      search?: string;
      operated_at?: ESortTypes;
      created_at?: ESortTypes;
      start_at?: string;
      end_at?: string;
    },
    @Req() req: Request
  ): Promise<any> {
    const { governanceId } = req.params;

    const historyManagement = await this.historyManagementService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query['created_at'] ? query['created_at'] : ESortTypes.ASC,
      operatedAt: query['operated_at'] ? query['operated_at'] : ESortTypes.ASC,
      startAt: query['start_at'] ?? undefined,
      endAt: query['end_at'] ?? undefined
    });

    return this.historyManagementFormatter.handleList(historyManagement);
  }
}
