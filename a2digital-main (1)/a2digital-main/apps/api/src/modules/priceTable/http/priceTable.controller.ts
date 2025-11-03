import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
  Query,
  Req,
  Res,
  UploadedFile,
  UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request, Response } from 'express';
import type { IListPriceTableFiltersDTO, IUpdatePriceTableAndItemsRequestDTO } from '../dtos';
import { PriceTableFormatter } from '../helpers/PriceTableFormatter';
import { PriceTableService } from '../services/PriceTableService/priceTable.service';
import type { PriceTableValidator } from '../validators/priceTable.validator';

@Controller('price-table')
export class PriceTableController {
  constructor(
    @Inject(PriceTableService)
    private readonly priceTableService: PriceTableService,
    @Inject(PriceTableFormatter)
    private readonly priceTableFormatter: PriceTableFormatter
  ) {}

  @Get()
  public async listAll(@Query() query: IListPriceTableFiltersDTO) {
    const filters = {
      per: query.per ? Number(query.per) : 10,
      page: query.page ? Number(query.page) : 1,
      createdAt: query.createdAt ? new Date(query.createdAt) : undefined,
      expiredAt: query.expiredAt ? new Date(query.expiredAt) : undefined,
      document: query.document ? query.document : undefined,
      title: query.title ? query.title : undefined
    };

    const { data, totalCount } = await this.priceTableService.listAll(filters);

    const priceTablesFormatted = this.priceTableFormatter.formatList(data, totalCount, filters);

    return priceTablesFormatted;
  }

  @Get(':id')
  public async findById(@Param('id') id: string) {
    const priceTable = await this.priceTableService.findById(id);

    const priceTablesFormatted =
      this.priceTableFormatter.priceTableWithServiceItemAndPrices(priceTable);

    return priceTablesFormatted;
  }

  @Put(':id')
  public async update(@Param('id') id: string, @Body() data: IUpdatePriceTableAndItemsRequestDTO) {
    const updatePriceTable = await this.priceTableService.update({
      priceTableId: id,
      companyPriceTable: data.companyPriceTable,
      serviceItemPrice: data.serviceItemPrice,
      serviceItemCostPrices: data.serviceItemCostPrices
    });

    const updatePriceTableFormatter = this.priceTableFormatter.updatePriceTable(updatePriceTable);

    return updatePriceTableFormatter;
  }

  @Post('bulk-create')
  @UseInterceptors(FileInterceptor('file'))
  public async bulkCreate(
    @UploadedFile() file: Express.Multer.File,
    @Body() data: PriceTableValidator
  ) {
    if (!file) {
      throw new BadRequestException('No files sent');
    }

    const bulkCreatePriceTable = await this.priceTableService.bulkCreation(file, data);

    const bulkCreatePriceTableFormatter =
      this.priceTableFormatter.BulkCreatePriceTable(bulkCreatePriceTable);

    return bulkCreatePriceTableFormatter;
  }

  @Delete('bulk-remove')
  public async bulkRemove(@Req() request: Request, @Res() res: Response) {
    const { ids } = request.body;

    for await (const id of ids) {
      await this.priceTableService.delete(id);
    }

    res.status(HttpStatus.NO_CONTENT).send();
  }

  @Delete(':id')
  public async remove(@Param('id') id: string, @Res() res: Response) {
    await this.priceTableService.delete(id);

    res.status(HttpStatus.NO_CONTENT).send();
  }

  @Get(':id/download')
  async generatePriceTable(@Param('id') id: string, @Res() res: Response) {
    const xlsxBuffer = await this.priceTableService.generatePriceTable(id);

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader('Content-Disposition', `attachment; filename=${xlsxBuffer.fileName}.xlsx`);

    res.send(xlsxBuffer.file);
  }
}
