import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { HubspotIntegrationService } from '../services/HubspotIntegrationService/implementations/HubspotIntegrationService';

@Processor('CheckPendingHubspotIntegrations')
export class CheckPendingHubspotIntegrationsProcessor extends WorkerHost {
  constructor(
    @Inject(HubspotIntegrationService)
    private readonly hubspotIntegrationService: HubspotIntegrationService
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    await this.hubspotIntegrationService.processPendingIntegrations();
  }
}
