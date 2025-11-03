import { Controller, Get, Inject, Param, Query } from '@nestjs/common';
import { ReportsAccessFormatter } from '../../helpers/reports-access.formatter';
import { CompanyReportsAccessService } from '../../services/CompanyReportsAccessService/company-reports-access.service';
import type {
  CompanyByIdReportsAccessQuery,
  CompanyReportsAccessChartQuery,
  CompanyReportsAccessQuery
} from '../../validators/company-reports-access.validator';

@Controller('reports/access/companies')
export class CompanyReportsAccessController {
  constructor(
    @Inject(CompanyReportsAccessService)
    private readonly companyReportsAccessService: CompanyReportsAccessService,
    @Inject(ReportsAccessFormatter)
    private readonly reportsAccessFormatter: ReportsAccessFormatter
  ) {}
  @Get('complete-reports')
  public async getAllReports() {
    const allReports = this.companyReportsAccessService.fetchCompanyAccessReports();

    return allReports;
  }

  @Get()
  public async getAll(@Query() query: CompanyReportsAccessQuery) {
    const { companies, count } = await this.companyReportsAccessService.getAll(query);

    return this.reportsAccessFormatter.formatCompanyList(companies, count, query);
  }

  @Get('chart')
  public async getChart(@Query() query: CompanyReportsAccessChartQuery) {
    return this.companyReportsAccessService.getChart(query);
  }

  @Get(':companyId/chart')
  public async getById(
    @Param('companyId') companyId: string,
    @Query() query: CompanyReportsAccessChartQuery
  ) {
    return this.companyReportsAccessService.getChartById(companyId, query);
  }

  @Get(':companyId/complete-reports')
  public async getByCompanyIdReports(@Param('companyId') companyId: string) {
    return this.companyReportsAccessService.getById(companyId);
  }

  @Get(':companyId/logs')
  public async getByCompanyIdLogsAndFilters(
    @Param('companyId') companyId: string,
    @Query() query: CompanyByIdReportsAccessQuery
  ) {
    return this.companyReportsAccessService.getByCompanyIdLogsAndFilters(companyId, query);
  }
}
