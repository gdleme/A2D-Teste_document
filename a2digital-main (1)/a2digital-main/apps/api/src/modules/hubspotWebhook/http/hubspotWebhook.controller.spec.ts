import { HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, type TestingModule } from '@nestjs/testing';
import { LogService } from 'log';
import { WebhookPayloadDto } from '../dtos/webhookPayload.dto';
import { HubspotWebhookService } from '../services/hubspotWebhook.service';
import { HubspotWebhookController } from './hubspotWebhook.controller';

// Mock para o objeto Request
const mockRequest = {
  method: 'POST',
  headers: { host: 'test.com' },
  originalUrl: '/hubspot-webhook'
};

// Interface para o payload do webhook
interface HubspotWebhookPayload {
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

describe('HubspotWebhookController', () => {
  let controller: HubspotWebhookController;
  let service: HubspotWebhookService;

  const mockResponse = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis()
  };

  const mockHubspotWebhookService = {
    validateWebhookSignature: jest.fn(),
    processWebhook: jest.fn()
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HubspotWebhookController],
      providers: [
        {
          provide: HubspotWebhookService,
          useValue: mockHubspotWebhookService
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn().mockReturnValue('test-secret')
          }
        },
        {
          provide: LogService,
          useValue: {
            log: jest.fn(),
            error: jest.fn()
          }
        }
      ]
    }).compile();

    controller = module.get<HubspotWebhookController>(HubspotWebhookController);
    service = module.get<HubspotWebhookService>(HubspotWebhookService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('handleWebhook', () => {
    it('should process a single webhook payload with valid signature', async () => {
      const payload: HubspotWebhookPayload = {
        eventId: '123',
        subscriptionId: '456',
        portalId: 789,
        appId: 101112,
        occurredAt: Date.now(),
        subscriptionType: 'deal.propertyChange',
        attemptNumber: 0,
        objectId: 131415,
        propertyName: 'dealstage',
        propertyValue: 'closedwon'
      };

      mockHubspotWebhookService.validateWebhookSignature.mockReturnValue(true);
      mockHubspotWebhookService.processWebhook.mockResolvedValue(undefined);

      await controller.handleWebhook(
        payload,
        { 'x-hubspot-signature': 'valid-signature', 'x-hubspot-signature-version': 'v1' },
        mockResponse as any,
        mockRequest as any
      );

      expect(mockHubspotWebhookService.validateWebhookSignature).toHaveBeenCalled();
      expect(mockHubspotWebhookService.processWebhook).toHaveBeenCalledWith(payload);
      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.OK);
      expect(mockResponse.json).toHaveBeenCalledWith({
        message: 'Webhook recebido com sucesso'
      });
    });

    it('should reject webhook with invalid signature', async () => {
      const payload: HubspotWebhookPayload = {
        eventId: '123',
        subscriptionId: '456',
        portalId: 789,
        appId: 101112,
        occurredAt: Date.now(),
        subscriptionType: 'deal.propertyChange',
        attemptNumber: 0,
        objectId: 131415,
        propertyName: 'dealstage',
        propertyValue: 'closedwon'
      };

      mockHubspotWebhookService.validateWebhookSignature.mockReturnValue(false);

      await controller.handleWebhook(
        payload,
        { 'x-hubspot-signature': 'invalid-signature', 'x-hubspot-signature-version': 'v1' },
        mockResponse as any,
        mockRequest as any
      );

      expect(mockHubspotWebhookService.validateWebhookSignature).toHaveBeenCalled();
      expect(mockHubspotWebhookService.processWebhook).not.toHaveBeenCalled();
      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.UNAUTHORIZED);
      expect(mockResponse.json).toHaveBeenCalledWith({
        message: 'Assinatura inválida ou ausente'
      });
    });

    it('should process an array of webhook payloads', async () => {
      const payload: HubspotWebhookPayload[] = [
        {
          eventId: '123',
          subscriptionId: '456',
          portalId: 789,
          appId: 101112,
          occurredAt: Date.now(),
          subscriptionType: 'deal.propertyChange',
          attemptNumber: 0,
          objectId: 131415,
          propertyName: 'dealstage',
          propertyValue: 'closedwon'
        },
        {
          eventId: '789',
          subscriptionId: '456',
          portalId: 789,
          appId: 101112,
          occurredAt: Date.now(),
          subscriptionType: 'deal.propertyChange',
          attemptNumber: 0,
          objectId: 161718,
          propertyName: 'dealstage',
          propertyValue: 'closedwon'
        }
      ];

      mockHubspotWebhookService.validateWebhookSignature.mockReturnValue(true);
      mockHubspotWebhookService.processWebhook.mockResolvedValue(undefined);

      await controller.handleWebhook(payload, {}, mockResponse as any, mockRequest as any);

      expect(mockHubspotWebhookService.validateWebhookSignature).toHaveBeenCalled();
      expect(mockHubspotWebhookService.processWebhook).toHaveBeenCalledTimes(2);
      expect(mockHubspotWebhookService.processWebhook).toHaveBeenCalledWith(payload[0]);
      expect(mockHubspotWebhookService.processWebhook).toHaveBeenCalledWith(payload[1]);
      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.OK);
      expect(mockResponse.json).toHaveBeenCalledWith({
        message: 'Webhook recebido com sucesso'
      });
    });

    it('should handle errors during webhook processing', async () => {
      const payload: HubspotWebhookPayload = {
        eventId: '123',
        subscriptionId: '456',
        portalId: 789,
        appId: 101112,
        occurredAt: Date.now(),
        subscriptionType: 'deal.propertyChange',
        attemptNumber: 0,
        objectId: 131415,
        propertyName: 'dealstage',
        propertyValue: 'closedwon'
      };

      const error = new Error('Test error');
      mockHubspotWebhookService.validateWebhookSignature.mockReturnValue(true);
      mockHubspotWebhookService.processWebhook.mockRejectedValue(error);

      await controller.handleWebhook(
        payload,
        { 'x-hubspot-signature': 'valid-signature', 'x-hubspot-signature-version': 'v1' },
        mockResponse as any,
        mockRequest as any
      );

      expect(mockHubspotWebhookService.validateWebhookSignature).toHaveBeenCalled();
      expect(mockHubspotWebhookService.processWebhook).toHaveBeenCalledWith(payload);
      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
      expect(mockResponse.json).toHaveBeenCalledWith({
        message: 'Erro ao processar webhook',
        error: 'Test error'
      });
    });
  });
});
