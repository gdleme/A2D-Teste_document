import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import {
  type IServiceLoteNetOfficeService,
  IServiceLoteNetOfficeServiceToken
} from '../../services/ServiceLoteNetOfficeService';

export const CreateServiceLoteNetOfficeProcessorQueueName = 'CreateServiceLoteNetOffice';

@Processor(CreateServiceLoteNetOfficeProcessorQueueName)
export class CreateServiceLoteNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(IServiceLoteNetOfficeServiceToken)
    private readonly serviceLoteNetOfficeServiceToken: IServiceLoteNetOfficeService
  ) {
    super();
  }

  public async process(job: Job): Promise<any> {
    await this.serviceLoteNetOfficeServiceToken.execute(job);
  }
}
