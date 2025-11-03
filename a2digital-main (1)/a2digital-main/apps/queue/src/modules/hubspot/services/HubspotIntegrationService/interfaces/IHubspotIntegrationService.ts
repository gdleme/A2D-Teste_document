import type { Job } from 'bullmq';
import type { HubspotIntegration } from 'database';

export interface IHubspotIntegrationService {
  processPendingIntegrations(): Promise<void>;
  processIntegration(integration: HubspotIntegration, job?: Job): Promise<boolean>;
}
