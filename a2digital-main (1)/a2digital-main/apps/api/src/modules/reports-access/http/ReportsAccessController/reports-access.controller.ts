import { Controller, Get, Inject, Param, Query } from '@nestjs/common';
import type { GetReportChartQueryDTO } from 'src/modules/reports-access/dtos/GetReportChartQuery.dto';
import { ReportsAccessService } from 'src/modules/reports-access/services/ReportsAccessService/reports-access.service';

@Controller('reports/access')
export class ReportsAccessController {
  constructor(
    @Inject(ReportsAccessService)
    private readonly reportsAccessService: ReportsAccessService
  ) {}

  @Get()
  public async getAllReports() {
    const allReports = this.reportsAccessService.fetchUserAndCompanyAccessReports();

    return allReports;
  }

  @Get('chart')
  public async getReportsChart(@Query() query: GetReportChartQueryDTO) {
    const chartReports = this.reportsAccessService.getReportsChart(query);

    return chartReports;
  }
}
