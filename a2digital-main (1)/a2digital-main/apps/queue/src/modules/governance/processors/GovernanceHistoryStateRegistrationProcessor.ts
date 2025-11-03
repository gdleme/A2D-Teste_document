import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';

import {
  type ICheckGovernanceStateRegistrationService,
  ICheckGovernanceStateRegistrationServiceToken
} from '../services/GovernanceService';

export const GovernanceHistoryStateRegistrationProcessorQueueName = 'CheckStateRegistrationWeekly';

@Processor(GovernanceHistoryStateRegistrationProcessorQueueName)
export class GovernanceHistoryStateRegistrationProcessor extends WorkerHost {
  constructor(
    @Inject(ICheckGovernanceStateRegistrationServiceToken)
    private readonly checkGovernanceStateRegistrationService: ICheckGovernanceStateRegistrationService
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    return this.checkGovernanceStateRegistrationService.execute();
  }
}
