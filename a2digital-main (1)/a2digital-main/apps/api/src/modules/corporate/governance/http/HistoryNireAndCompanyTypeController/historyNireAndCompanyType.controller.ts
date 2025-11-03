import { Controller, Get, Inject, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { HistoryNireAndCompanyTypeFormatter } from '../../helpers/formatters/historyNireAndCompanyType.formatter';
import { HistoryNireAndCompanyTypeService } from '../../services/HistoryNireAndCompanyType/historyNireAndCompanyType.service';

@Controller('/corporate/governance/history/nire-company-type')
export class HistoryNireAndCompanyTypeController {
  constructor(
    @Inject(HistoryNireAndCompanyTypeService)
    private readonly historyNireAndCompanyTypeService: HistoryNireAndCompanyTypeService,
    @Inject(HistoryNireAndCompanyTypeFormatter)
    private readonly historyNireAndCompanyTypeFormatter: HistoryNireAndCompanyTypeFormatter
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

    const historyNireAndCompanyType =
      await this.historyNireAndCompanyTypeService.listByGovernanceId({
        governanceId,
        search: query.search,
        operatedAt: query.operated_at ? query.operated_at : ESortTypes.ASC,
        createdAt: query.created_at ? query.created_at : ESortTypes.ASC
      });

    return this.historyNireAndCompanyTypeFormatter.handleList(historyNireAndCompanyType);
  }
}
