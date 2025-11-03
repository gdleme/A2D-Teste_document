import { Controller, Get, Inject, Param, Query } from '@nestjs/common';
import { ReportsAccessFormatter } from '../../helpers/reports-access.formatter';
import { ProjectReportsAccessService } from '../../services/ProjectReportsAccessService/project-reports-access.service';
import type {
  ProjectReportsAccessChartQuery,
  ProjectReportsAccessLog,
  ProjectReportsAccessQuery
} from '../../validators/project-reports-access-validator';

@Controller('reports/access/projects')
export class ProjectReportsAccessController {
  constructor(
    @Inject(ProjectReportsAccessService)
    private readonly projectReportsAccessService: ProjectReportsAccessService,
    @Inject(ReportsAccessFormatter)
    private readonly reportsAccessFormatter: ReportsAccessFormatter
  ) {}

  @Get()
  public async getAll(@Query() query: ProjectReportsAccessQuery) {
    const { projects, count } = await this.projectReportsAccessService.getAll(query);

    return this.reportsAccessFormatter.formatProjectList(projects, count, query);
  }

  @Get('complete-reports')
  public async getAllReports() {
    const allReports = this.projectReportsAccessService.fetchProjectAccessReports();

    return allReports;
  }

  @Get('chart')
  public async getChart(@Query() query: ProjectReportsAccessChartQuery) {
    return this.projectReportsAccessService.getChart(query);
  }

  @Get(':projectId/complete-reports')
  public async findById(@Param('projectId') projectId: string) {
    return this.projectReportsAccessService.findByProjectIdProjectAccessReports(projectId);
  }

  @Get(':projectId/logs')
  public async findByIdLogs(
    @Param('projectId') projectId: string,
    @Query() query: ProjectReportsAccessLog
  ) {
    return this.projectReportsAccessService.findByProjectIdLogs(projectId, query);
  }

  @Get(':projectId/chart')
  public async getByProjectIdChart(
    @Param('projectId') projectId: string,
    @Query() query: ProjectReportsAccessChartQuery
  ) {
    return this.projectReportsAccessService.getByProjectIdChart(projectId, query);
  }
}
