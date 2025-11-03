export class WebhookPayloadDto {
  // Propriedades básicas que todos os webhooks do HubSpot têm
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

  // Propriedades específicas para diferentes tipos de eventos
  // Estas podem variar dependendo do tipo de evento que você está ouvindo
  // Exemplo para contatos:
  properties?: {
    [key: string]: {
      value: string;
      versions: Array<{
        name: string;
        value: string;
        timestamp: number;
        sourceId: string;
        source: string;
        sourceVid: Array<any>;
      }>;
    };
  };

  // Para eventos de negócios/deals
  dealId?: number;
  dealProperties?: any;

  // Para eventos de empresas/companies
  companyId?: number;
  companyProperties?: any;

  // Para eventos de tickets
  ticketId?: number;
  ticketProperties?: any;
}
