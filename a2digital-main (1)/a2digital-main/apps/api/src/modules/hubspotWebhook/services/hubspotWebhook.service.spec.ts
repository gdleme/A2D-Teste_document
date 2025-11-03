import { createHmac } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { Test, type TestingModule } from '@nestjs/testing';
import { LogService } from 'log';
import type { WebhookPayloadDto } from '../dtos/webhookPayload.dto';
import { HubspotWebhookService } from './hubspotWebhook.service';

describe('HubspotWebhookService', () => {
  let service: HubspotWebhookService;
  let configService: ConfigService;
  let logService: LogService;

  const mockConfigService = {
    get: jest.fn()
  };

  const mockLogService = {
    createLog: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HubspotWebhookService,
        {
          provide: ConfigService,
          useValue: mockConfigService
        },
        {
          provide: LogService,
          useValue: mockLogService
        }
      ]
    }).compile();

    service = module.get<HubspotWebhookService>(HubspotWebhookService);
    configService = module.get<ConfigService>(ConfigService);
    logService = module.get<LogService>(LogService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('validateWebhookSignature', () => {
    it('should return false if signature is not provided', () => {
      const result = service.validateWebhookSignature('', 'v1', '{}');
      expect(result).toBe(false);
    });

    it('should return false if client secret is not configured', () => {
      mockConfigService.get.mockReturnValue(null);
      const result = service.validateWebhookSignature('signature', 'v1', '{}');
      expect(result).toBe(false);
    });

    it('should return false if signature version is not supported', () => {
      mockConfigService.get.mockReturnValue('client-secret');
      const result = service.validateWebhookSignature('signature', 'v2', '{}');
      expect(result).toBe(false);
    });

    it('should return true if signature is valid', () => {
      const clientSecret = 'test-client-secret';
      const requestBody = '{"test":"data"}';

      mockConfigService.get.mockReturnValue(clientSecret);

      // Calcular a assinatura esperada
      const hmac = createHmac('sha256', clientSecret);
      const expectedSignature = hmac.update(requestBody).digest('hex');

      const result = service.validateWebhookSignature(expectedSignature, 'v1', requestBody);
      expect(result).toBe(true);
    });

    it('should return false if signature is invalid', () => {
      const clientSecret = 'test-client-secret';
      const requestBody = '{"test":"data"}';

      mockConfigService.get.mockReturnValue(clientSecret);

      const result = service.validateWebhookSignature('invalid-signature', 'v1', requestBody);
      expect(result).toBe(false);
    });
  });

  describe('processWebhook', () => {
    it('should log the webhook event', async () => {
      const payload: WebhookPayloadDto = {
        eventId: 'event-123',
        subscriptionId: 'sub-123',
        portalId: 123456,
        appId: 654321,
        occurredAt: Date.now(),
        subscriptionType: 'contact.propertyChange',
        attemptNumber: 1,
        objectId: 789
      };

      await service.processWebhook(payload);

      expect(mockLogService.createLog).toHaveBeenCalledWith({
        event: 'HUBSPOT_WEBHOOK',
        details: expect.any(String)
      });
    });

    it('should handle contact property change events', async () => {
      const payload: WebhookPayloadDto = {
        eventId: 'event-123',
        subscriptionId: 'sub-123',
        portalId: 123456,
        appId: 654321,
        occurredAt: Date.now(),
        subscriptionType: 'contact.propertyChange',
        attemptNumber: 1,
        objectId: 789
      };

      // Espionar o método privado
      const spy = jest.spyOn(service as any, 'handleContactPropertyChange');

      await service.processWebhook(payload);

      expect(spy).toHaveBeenCalledWith(payload);
    });

    it('should handle deal property change events', async () => {
      const payload: WebhookPayloadDto = {
        eventId: 'event-123',
        subscriptionId: 'sub-123',
        portalId: 123456,
        appId: 654321,
        occurredAt: Date.now(),
        subscriptionType: 'deal.propertyChange',
        attemptNumber: 1,
        objectId: 789
      };

      // Espionar o método privado
      const spy = jest.spyOn(service as any, 'handleDealPropertyChange');

      await service.processWebhook(payload);

      expect(spy).toHaveBeenCalledWith(payload);
    });

    it('should handle company property change events', async () => {
      const payload: WebhookPayloadDto = {
        eventId: 'event-123',
        subscriptionId: 'sub-123',
        portalId: 123456,
        appId: 654321,
        occurredAt: Date.now(),
        subscriptionType: 'company.propertyChange',
        attemptNumber: 1,
        objectId: 789
      };

      // Espionar o método privado
      const spy = jest.spyOn(service as any, 'handleCompanyPropertyChange');

      await service.processWebhook(payload);

      expect(spy).toHaveBeenCalledWith(payload);
    });

    it('should handle ticket property change events', async () => {
      const payload: WebhookPayloadDto = {
        eventId: 'event-123',
        subscriptionId: 'sub-123',
        portalId: 123456,
        appId: 654321,
        occurredAt: Date.now(),
        subscriptionType: 'ticket.propertyChange',
        attemptNumber: 1,
        objectId: 789
      };

      // Espionar o método privado
      const spy = jest.spyOn(service as any, 'handleTicketPropertyChange');

      await service.processWebhook(payload);

      expect(spy).toHaveBeenCalledWith(payload);
    });

    it('should log a warning for unhandled event types', async () => {
      const payload: WebhookPayloadDto = {
        eventId: 'event-123',
        subscriptionId: 'sub-123',
        portalId: 123456,
        appId: 654321,
        occurredAt: Date.now(),
        subscriptionType: 'unknown.event',
        attemptNumber: 1,
        objectId: 789
      };

      // Espionar o método de log
      const spy = jest.spyOn(service['logger'], 'warn');

      await service.processWebhook(payload);

      expect(spy).toHaveBeenCalledWith(`Tipo de evento não tratado: ${payload.subscriptionType}`);
    });
  });
});
