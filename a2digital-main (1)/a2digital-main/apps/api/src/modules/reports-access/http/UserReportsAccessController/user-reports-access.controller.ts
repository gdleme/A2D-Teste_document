import { Controller, Get, Inject, Param, Query } from '@nestjs/common';
import type {
  FindLogsByUserIdByFiltersDTO,
  GetLogCountsByPeriodDTO,
  IListUserReportAccessDTO
} from 'src/modules/reports-access/dtos/ReportsAccess.dto';
import { ReportsAccessFormatter } from 'src/modules/reports-access/helpers/reports-access.formatter';
import { UserReportsAccessService } from 'src/modules/reports-access/services/UserReportsAccessService/user-reports-access.service';

@Controller('reports/access/users')
export class UserReportsAccessController {
  constructor(
    @Inject(UserReportsAccessService)
    private readonly userReportsAccessService: UserReportsAccessService,
    @Inject(ReportsAccessFormatter)
    private readonly reportsAccessFormatter: ReportsAccessFormatter
  ) {}

  @Get('complete-reports')
  public async getAllUserCompleteReports() {
    const allReports = this.userReportsAccessService.getAllUserCompleteReports();

    return allReports;
  }

  @Get()
  public async listAllUserReports(@Query() query: IListUserReportAccessDTO) {
    const { users, count } = await this.userReportsAccessService.listAllUserReports(query);

    const data = this.reportsAccessFormatter.formatUserList(users, count, query);

    return data;
  }
  @Get(':userId/chart')
  public async getByUserIdReportsChart(
    @Param('userId') id: string,
    @Query() query: GetLogCountsByPeriodDTO
  ) {
    return this.userReportsAccessService.getByUserIdReportsChart(id, query);
  }

  @Get(':userId/logs')
  public async fetchUserLogsByEvent(
    @Param('userId') id: string,
    @Query() query: FindLogsByUserIdByFiltersDTO
  ) {
    const logs = await this.userReportsAccessService.findLogsByUserIdByFilters(id, query);

    return this.reportsAccessFormatter.formatByUserLogsList(logs);
  }
}
