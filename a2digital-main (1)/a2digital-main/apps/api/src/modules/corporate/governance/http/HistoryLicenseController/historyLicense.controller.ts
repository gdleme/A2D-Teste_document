import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Post,
  Query,
  Req,
  UploadedFiles,
  UseInterceptors
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import type { Request } from 'express';
import { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';

import { HistoryLicenseFormatter } from '../../helpers/formatters/historyLicense.formatter';
import {
  type ICreateHistoryLicenseService,
  ICreateHistoryLicenseServiceToken
} from '../../services/HistoryLicense/CreateHistoryLicense';
import {
  type IFindAllByCompanyIdHistoryLicenseService,
  IFindAllByCompanyIdHistoryLicenseServiceToken
} from '../../services/HistoryLicense/FindAllByCompanyIdHistoryLicense';
import { HistoryLicenseService } from '../../services/HistoryLicense/historyLicense.service';

@Controller('/corporate/governance/history/licenses')
export class HistoryLicenseController {
  constructor(
    @Inject(HistoryLicenseService)
    private readonly historyLicenseService: HistoryLicenseService,

    @Inject(ICreateHistoryLicenseServiceToken)
    private readonly createHistoryLicenseService: ICreateHistoryLicenseService,

    @Inject(IFindAllByCompanyIdHistoryLicenseServiceToken)
    private readonly findAllByCompanyIdHistoryLicenseService: IFindAllByCompanyIdHistoryLicenseService,

    @Inject(HistoryLicenseFormatter)
    private readonly historyLicenseFormatter: HistoryLicenseFormatter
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

    const historyLicense = await this.historyLicenseService.listByGovernanceId({
      governanceId,
      search: query.search,
      createdAt: query['created_at'] ? query['created_at'] : ESortTypes.ASC,
      operatedAt: query['operated_at'] ? query['operated_at'] : ESortTypes.ASC
    });

    return this.historyLicenseFormatter.handleList(historyLicense);
  }

  @Get()
  public async findAllByCompanyId(
    @Query()
    query: {
      search?: string;
    },
    @Req() req: Request
  ) {
    const { user } = req;

    const historyLicense = await this.findAllByCompanyIdHistoryLicenseService.execute({
      userId: user.idNav,
      search: query.search
    });

    return this.historyLicenseFormatter.handleListByCompanyId(historyLicense);
  }

  @Post(':governanceId')
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FilesInterceptor('documents'))
  public async create(
    @Param('governanceId') governanceId: string,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[]
  ) {
    const { user } = req;

    await this.createHistoryLicenseService.execute({
      userId: user.idNav,
      documents,
      governanceId,
      status: req.body['status'],
      licenseId: req.body['license_id'],
      operatedAt: new Date(req.body['operated_at']),
      expiredAt: req.body['expired_at'] ? new Date(req.body['expired_at']) : undefined
    });
  }
}
