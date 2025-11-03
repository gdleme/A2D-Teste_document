import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Query,
  Req,
  UploadedFile,
  UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';

import { HistoryGovernanceBranchFormatter } from '../../helpers/formatters/historyGovernanceBranch.formatter';
import { HistoryGovernanceBranchService } from '../../services/HistoryGovernanceBranch/historyGovernanceBranch.service';

@Controller('/corporate/governance/history/branches')
export class HistoryGovernanceBranchController {
  constructor(
    @Inject(HistoryGovernanceBranchService)
    private readonly historyGovernanceBranchService: HistoryGovernanceBranchService,
    @Inject(HistoryGovernanceBranchFormatter)
    private readonly historyGovernanceBranchFormatter: HistoryGovernanceBranchFormatter
  ) {}

  @Get(':governanceId')
  public async findAll(
    @Query()
    query: {
      search?: string;
      constitution_at?: ESortTypes;
      created_at?: ESortTypes;
    },
    @Req() req: Request
  ) {
    const { governanceId } = req.params;

    const historyBranch = await this.historyGovernanceBranchService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query.created_at ? query.created_at : ESortTypes.ASC
    });

    return this.historyGovernanceBranchFormatter.handleList(historyBranch);
  }
}
