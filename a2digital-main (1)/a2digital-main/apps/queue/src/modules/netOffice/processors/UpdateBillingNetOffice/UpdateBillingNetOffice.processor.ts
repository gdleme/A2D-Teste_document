import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import {
  type IBillingNetOfficeService,
  IBillingNetOfficeServiceToken
} from '../../services/BillingNetOfficeService';

export const UpdateBillingNetOfficeProcessorQueueName = 'UpdateBillingNetOffice';

@Processor(UpdateBillingNetOfficeProcessorQueueName)
export class UpdateBillingNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(IBillingNetOfficeServiceToken)
    private readonly billingNetOfficeService: IBillingNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    return this.billingNetOfficeService.update(job.data, job);
  }
}
