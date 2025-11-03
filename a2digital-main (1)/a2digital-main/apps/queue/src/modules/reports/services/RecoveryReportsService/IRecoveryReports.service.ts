import type { Job } from 'bullmq';

export const IRecoveryReportsServiceToken = Symbol('IRecoveryReportsService');

export interface IRecoveryReportsService {
  execute(params: IRecoveryReportsService.Params): Promise<IRecoveryReportsService.Result>;
}

export namespace IRecoveryReportsService {
  export type Params = Job;

  export type Result = void;
}
