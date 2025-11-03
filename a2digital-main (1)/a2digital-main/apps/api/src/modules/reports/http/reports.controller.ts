import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Post,
  Put,
  Req,
  UseGuards
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { type IReportsService, IReportsServiceToken } from '../services';
// biome-ignore lint/style/useImportType: <explanation>
import { CreateReportValidator } from '../validators/CreateReport.validator';

@Controller('reports')
@ApiTags('Relatorio de Projetos')
export class ReportsController {
  constructor(@Inject(IReportsServiceToken) private readonly reportsService: IReportsService) {}

  @Post()
  @UseGuards(AuthGuard)
  public async create(@Body() body: CreateReportValidator, @Req() req: Request) {
    const userId = req.user.idNav;

    await this.reportsService.create({ ...body, userId });

    return { message: 'Report created successfully.' };
  }

  @Delete(':reportId')
  @UseGuards(AuthGuard)
  public async delete(@Param('reportId') id: string, @Req() req: Request) {
    await this.reportsService.delete(id, req.user.idNav);

    return { message: 'Report deleted successfully.' };
  }
}
