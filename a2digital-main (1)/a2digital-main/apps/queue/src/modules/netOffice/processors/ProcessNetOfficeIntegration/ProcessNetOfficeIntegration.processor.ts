import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import {
  type INetOfficeIntegrationService,
  INetOfficeIntegrationServiceToken
} from '../../services/NetOfficeIntegrationService';

export const ProcessNetOfficeIntegrationProcessorQueueName = 'ProcessNetOfficeIntegrationProcessor';

@Processor(ProcessNetOfficeIntegrationProcessorQueueName)
export class ProcessNetOfficeIntegrationProcessor extends WorkerHost {
  constructor(
    @Inject(INetOfficeIntegrationServiceToken)
    private readonly netOfficeIntegrationService: INetOfficeIntegrationService
  ) {
    super();
  }

  public async process(job: Job): Promise<void> {
    const success = await this.netOfficeIntegrationService.processIntegration(job);

    if (!success) {
      throw new Error('Falha na integração');
    }
  }
}
