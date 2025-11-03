import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import {
  type IRecoveryReportsService,
  IRecoveryReportsServiceToken
} from '../services/RecoveryReportsService';

export const RecoveryReportsProcessorQueueName = 'RecoveryReportsProcessor';

@Processor(RecoveryReportsProcessorQueueName)
export class RecoveryReportsProcessor extends WorkerHost {
  constructor(
    @Inject(IRecoveryReportsServiceToken)
    private readonly recoveryReportsService: IRecoveryReportsService
  ) {
    super();
  }

  process(job: Job): Promise<any> {
    return this.recoveryReportsService.execute(job);
  }
}
