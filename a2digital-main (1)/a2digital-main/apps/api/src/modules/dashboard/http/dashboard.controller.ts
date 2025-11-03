import { Controller, Get, Inject, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { DashboardCustomerFormatter } from '../helpers/DashboardCustomerFormatter';
import { DashboardService } from '../services/dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(@Inject(DashboardService) private readonly dashboardService: DashboardService) {}

  @Get('a2')
  public async findDashboardA2() {
    return this.dashboardService.dashboardA2();
  }

  @Get('customer')
  public async findDashboardCustomer(
    @Req() req: Request,
    @Query() query: { companyId?: string; endAt?: string; startAt?: string; serviceUF?: string }
  ) {
    const dashboard = await this.dashboardService.dashboardCustomer({
      user: req.user,
      companyId: query.companyId,
      serviceUF: query.serviceUF,
      endAt: query.endAt ? new Date(query.endAt) : undefined,
      startAt: query.startAt ? new Date(query.startAt) : undefined
    });

    return dashboard;
  }
}
