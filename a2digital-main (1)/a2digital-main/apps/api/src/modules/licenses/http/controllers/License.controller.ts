import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
  Query,
  UploadedFile,
  UseInterceptors
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import {
  type IBulkCreateLicenseService,
  IBulkCreateLicenseServiceToken
} from '../../services/BulkCreateLicenseService';
import {
  type ICreateLicenseService,
  ICreateLicenseServiceToken
} from '../../services/CreateLicenseService';
import {
  type IDeleteLicenseService,
  IDeleteLicenseServiceToken
} from '../../services/DeleteLicenseService';
import {
  type IFindAllLicensesService,
  IFindAllLicensesServiceToken
} from '../../services/FindAllLicensesService';
import {
  type IFindLicenseByIdService,
  IFindLicenseByIdServiceToken
} from '../../services/FindLicenseByIdService';
import {
  type IUpdateLicenseService,
  IUpdateLicenseServiceToken
} from '../../services/UpdateLicenseService';
import { LicenseFormatter } from '../formatters/LicenseFormatter/License.formatter';
import type {
  CreateLicenseValidator,
  FindAllLicenseValidator,
  UpdateLicenseValidator
} from '../validators/License.validator';

@Controller('licenses')
export class LicenseController {
  constructor(
    @Inject(ICreateLicenseServiceToken)
    private readonly createLicenseService: ICreateLicenseService,

    @Inject(IBulkCreateLicenseServiceToken)
    private readonly bulkCreateLicenseService: IBulkCreateLicenseService,

    @Inject(IFindAllLicensesServiceToken)
    private readonly findAllLicensesService: IFindAllLicensesService,

    @Inject(IFindLicenseByIdServiceToken)
    private readonly findLicenseByIdService: IFindLicenseByIdService,

    @Inject(IUpdateLicenseServiceToken)
    private readonly updateLicenseService: IUpdateLicenseService,

    @Inject(IDeleteLicenseServiceToken)
    private readonly deleteLicenseService: IDeleteLicenseService,

    @Inject(LicenseFormatter)
    private readonly licenseFormatter: LicenseFormatter
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  public async create(@Body() body: CreateLicenseValidator) {
    return this.createLicenseService.execute(body);
  }

  @Get()
  public async findAll(@Query() query: FindAllLicenseValidator) {
    const { page = '1', per = '10', title } = query;

    const data = await this.findAllLicensesService.execute({
      page: Number(page),
      per: Number(per),
      title
    });

    const licenses = this.licenseFormatter.handleList(data.licenses);

    return { data: licenses, count: data.count };
  }

  @Put(':licenseId')
  public async update(@Param('licenseId') id: string, @Body() body: UpdateLicenseValidator) {
    return this.updateLicenseService.execute({ id, ...body });
  }

  @Delete(':licenseId')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async delete(@Param('licenseId') id: string) {
    return this.deleteLicenseService.execute(id);
  }

  @Get(':licenseId')
  public async findOne(@Param('licenseId') id: string) {
    const license = await this.findLicenseByIdService.execute(id);

    return this.licenseFormatter.handle(license);
  }

  @Post('/bulk-create')
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FileInterceptor('file'))
  public async bulkCreate(@UploadedFile() file: Express.Multer.File) {
    return this.bulkCreateLicenseService.execute(file);
  }
}
