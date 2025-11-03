import type { LogEvents } from 'database';

export enum ReportChartType {
  ACCESS = 'access',
  ORDERS = 'order'
}

export interface GetReportChartQueryDTO {
  endAt?: string;
  startAt?: string;
  event: LogEvents;
  type: 'year' | 'month' | 'day';
}
