import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { HubspotIntegrationService } from '../services/HubspotIntegrationService/implementations/HubspotIntegrationService';

@Processor('ProcessHubspotIntegration')
export class ProcessHubspotIntegrationProcessor extends WorkerHost {
  constructor(
    @Inject(HubspotIntegrationService)
    private readonly hubspotIntegrationService: HubspotIntegrationService
  ) {
    super();
  }

  async process(job: Job): Promise<void> {
    const success = await this.hubspotIntegrationService.processIntegration(job.data, job);
    if (!success) {
      throw new Error('Falha na integração');
    }
  }
}
