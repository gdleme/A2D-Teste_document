import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import {
  type INetOfficeIntegrationService,
  INetOfficeIntegrationServiceToken
} from '../../services/NetOfficeIntegrationService';

export const CheckPendingNetOfficeIntegrationsProcessorQueueName =
  'CheckPendingNetOfficeIntegrations';

@Processor(CheckPendingNetOfficeIntegrationsProcessorQueueName)
export class CheckPendingNetOfficeIntegrationsProcessor extends WorkerHost {
  constructor(
    @Inject(INetOfficeIntegrationServiceToken)
    private readonly netOfficeIntegrationService: INetOfficeIntegrationService
  ) {
    super();
  }

  public async process(job: Job): Promise<any> {
    await this.netOfficeIntegrationService.processPendingIntegrations(job);
  }
}
