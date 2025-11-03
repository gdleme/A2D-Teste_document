import type { Job } from 'bullmq';
import type { Report } from '../../entities/Report.entity';

export const IGenerateReportServiceToken = Symbol('IGenerateReportService');

export interface IGenerateReportService {
  execute(params: IGenerateReportService.Params, job: Job): Promise<IGenerateReportService.Result>;
}

export namespace IGenerateReportService {
  export type Params = {
    report: Report;
  };

  export type Result = void;
}
