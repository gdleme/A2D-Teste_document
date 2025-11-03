import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Patch,
  Post,
  Query,
  Req
} from '@nestjs/common';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';

import { HistoryStateRegistrationsFormatter } from '../../helpers/formatters/historyStateRegistration.formatter';
import {
  type ICreateHistoryStateRegistrationService,
  ICreateHistoryStateRegistrationServiceToken
} from '../../services/HistoryStateRegistration/CreateHistoryStateRegistration';
import {
  type IRevalidateHistoryStateRegistrationService,
  IRevalidateHistoryStateRegistrationServiceToken
} from '../../services/HistoryStateRegistration/RevalidateHistoryStateRegistration';
import { HistoryStateRegistrationService } from '../../services/HistoryStateRegistration/historyStateRegistration.service';

@Controller('/corporate/governance/history/state-registrations')
export class HistoryStateRegistrationController {
  constructor(
    @Inject(HistoryStateRegistrationService)
    private readonly historyStateRegistrationService: HistoryStateRegistrationService,
    @Inject(ICreateHistoryStateRegistrationServiceToken)
    private readonly createHistoryStateRegistrationService: ICreateHistoryStateRegistrationService,
    @Inject(IRevalidateHistoryStateRegistrationServiceToken)
    private readonly revalidateHistoryStateRegistrationService: IRevalidateHistoryStateRegistrationService,
    @Inject(HistoryStateRegistrationsFormatter)
    private readonly historyStateRegistrationFormatter: HistoryStateRegistrationsFormatter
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

    const historyStateRegistration = await this.historyStateRegistrationService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query['created_at'] ? query['created_at'] : ESortTypes.ASC,
      operatedAt: query['operated_at'] ? query['operated_at'] : ESortTypes.ASC
    });

    return this.historyStateRegistrationFormatter.handleList(historyStateRegistration);
  }

  @Post(':governanceId')
  @HttpCode(HttpStatus.CREATED)
  public async create(@Param('governanceId') governanceId: string, @Req() request: Request) {
    const { idNav: userId } = request.user;

    return await this.createHistoryStateRegistrationService.execute({ governanceId, userId });
  }

  @Patch(':governanceId/revalidate')
  @HttpCode(HttpStatus.OK)
  public async revalidate(@Param('governanceId') governanceId: string, @Req() request: Request) {
    const { idNav: userId } = request.user;

    return this.revalidateHistoryStateRegistrationService.execute({ governanceId, userId });
  }
}
