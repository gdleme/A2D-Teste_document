import type { HubspotIntegration } from 'database';

export interface IHubspotIntegrationsRepository {
  findPendingIntegrations(): Promise<HubspotIntegration[]>;
  updateIntegrationStatus(
    id: number,
    status: string,
    errorMessage?: string
  ): Promise<HubspotIntegration>;

  createDealOwner(data: {
    ownerName: string;
    externalId: string;
    ownerEmail: string;
  }): Promise<void>;

  createDeal(data: {
    externalId: string;
    approvedAt: Date;
    totalValue: number;
    documentUrl: string;
  }): Promise<void>;
}
