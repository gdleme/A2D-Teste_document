import type { Job } from 'bullmq';
import type { NetOfficeIntegration } from 'database';
export const INetOfficeIntegrationServiceToken = Symbol('INetOfficeIntegrationService');

export interface INetOfficeIntegrationService {
  processIntegration(job: INetOfficeIntegrationService.ProcessIntegrationParams): Promise<boolean>;

  processPendingIntegrations(
    params: INetOfficeIntegrationService.ProcessPendingIntegrationsParams
  ): Promise<void>;
}

export namespace INetOfficeIntegrationService {
  export type ProcessPendingIntegrationsParams = Job;
  export type ProcessIntegrationParams = Job<NetOfficeIntegration>;
}
