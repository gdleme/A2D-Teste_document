export * from './hubspot.module';
export * from './services/hubspot.service';

// Exportar tipos
export interface HubspotWebhookPayload {
  eventId: string;
  subscriptionId: string;
  portalId: number;
  appId: number;
  occurredAt: number;
  subscriptionType: string;
  attemptNumber: number;
  objectId: number;
  propertyName?: string;
  propertyValue?: string;
}
