import type { Report as IReport, TaskStatuses } from 'database';

export enum ReportStatus {
  ERROR = 'ERROR',
  PENDING = 'PENDING',
  DELETED = 'DELETED',
  COMPLETED = 'COMPLETED',
  PROCESSING = 'PROCESSING',
  FINISHED = 'FINISHED'
}

export interface Report extends IReport {
  emails: string[];
  status: ReportStatus;
  filters: {
    cities: string[];
    states: string[];
    taskIds: string[];
    scopeIds: string[];
    squadIds: string[];
    companyIds: string[];
    projectIds: string[];
    projectEndAt: string;
    protocolIds: string[];
    projectStartAt: string;
    status: TaskStatuses[];
    paymentMethodIds: string[];
  };
  scheduling: {
    HOUR: string;
    END_DATE: string;
    START_DATE: string;
    WEEKDAYS?: string[];
    DAY_OF_MONTH: number;
    NEXT_RUN_DATE: string;
    MONTH_INTERVAL: number;
    TYPE: 'XLSX|CSV' | 'PDF' | 'PDF|DASHBOARD';
    RECURRING: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
  };
}
