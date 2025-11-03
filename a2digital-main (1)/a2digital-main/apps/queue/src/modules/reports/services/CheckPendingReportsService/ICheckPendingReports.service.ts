import type { Job } from 'bullmq';
import type { Report } from '../../entities/Report.entity';

export const ICheckPendingReportsServiceToken = Symbol('ICheckPendingReportsService');

export interface ICheckPendingReportsService {
  execute(job: Job): Promise<void>;
}
