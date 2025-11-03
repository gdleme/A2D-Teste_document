import type { User } from 'database';

export interface IDashboardService {
  dashboardCustomer: (params: IDashboardService.CustomerDashboardParams) => Promise<any>;
}

export namespace IDashboardService {
  export type CustomerDashboardParams = {
    endAt?: Date;
    startAt?: Date;
    serviceUF?: string;
    companyId: string;
    user: Partial<User>;
  };
}
