import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';

import type { Job } from 'bullmq';
import {
  type ICheckPendingReportsService,
  ICheckPendingReportsServiceToken
} from '../services/CheckPendingReportsService';

export const CheckPendingReportsQueueName = 'CheckPendingReports';

@Processor(CheckPendingReportsQueueName)
export class CheckPendingReportsProcessor extends WorkerHost {
  constructor(
    @Inject(ICheckPendingReportsServiceToken)
    private readonly checkPendingReportsServiceToken: ICheckPendingReportsService
  ) {
    super();
  }

  public async process(job: Job): Promise<any> {
    return this.checkPendingReportsServiceToken.execute(job);
  }
}
