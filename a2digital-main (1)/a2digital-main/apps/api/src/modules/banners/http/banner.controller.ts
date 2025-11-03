import {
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
import { BannerFormatter } from '../helpers/banner.formatter';
import { BannerService } from '../services/banner.service';
import type {
  CreateBannerValidator,
  ListBannerValidator,
  UpdateBannerValidator
} from '../validator/banner.validator';

@Controller('banners')
export class BannerController {
  constructor(
    @Inject(BannerService)
    private readonly bannerService: BannerService,
    @Inject(BannerFormatter)
    private bannerFormatter: BannerFormatter
  ) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  public async create(
    @Body() body: CreateBannerValidator,
    @UploadedFile() file: Express.Multer.File
  ) {
    const permanent = JSON.parse(body.permanent);
    const banner = await this.bannerService.create({ ...body, permanent }, file);

    return this.bannerFormatter.handle(banner);
  }

  @Get()
  public async finAll(@Query() query: ListBannerValidator) {
    const filters = {
      per: query.per ? Number(query.per) : 10,
      page: query.page ? Number(query.page) : 1,
      title: query.title ? query.title : undefined,
      publishedAt: query.publishedAt ? new Date(query.publishedAt) : undefined,
      unpublishedAt: query.unpublishedAt ? new Date(query.unpublishedAt) : undefined
    };

    const { totalCount, banners } = await this.bannerService.findAll(filters);

    return this.bannerFormatter.formatList(banners, totalCount, filters);
  }

  @Get('available')
  public async findBannersToDate() {
    const banners = await this.bannerService.findToDate();

    return this.bannerFormatter.listAll(banners);
  }

  @Get(':id')
  public async findOne(@Param('id') id: string) {
    const banner = await this.bannerService.findOne(id);

    return this.bannerFormatter.handle(banner);
  }

  @Put(':id')
  public async update(@Param('id') id: string, @Body() body: UpdateBannerValidator) {
    const banner = await this.bannerService.update({ id, ...body });

    return this.bannerFormatter.handle(banner);
  }

  @Delete('bulk-remove')
  public async bulkRemove(@Req() request: Request, @Res() res: Response) {
    const { ids } = request.body;

    for await (const id of ids) {
      await this.bannerService.delete(id);
    }

    res.status(HttpStatus.NO_CONTENT).send();
  }

  @Delete(':id')
  public async remove(@Param('id') id: string, @Res() res: Response) {
    await this.bannerService.delete(id);

    res.status(HttpStatus.NO_CONTENT).send();
  }
}
