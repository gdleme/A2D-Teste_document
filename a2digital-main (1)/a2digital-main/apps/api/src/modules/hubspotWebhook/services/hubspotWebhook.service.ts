import { HubspotService } from '@a2digital/hubspot';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LogService } from 'log';

@Injectable()
export class HubspotWebhookService {
  private readonly logger = new Logger(HubspotWebhookService.name);

  constructor(
    @Inject(ConfigService)
    private readonly configService: ConfigService,
    @Inject(LogService)
    private readonly logService: LogService,
    @Inject(HubspotService)
    private readonly hubspotService: HubspotService
  ) {}

  /**
   * Valida a assinatura do webhook do HubSpot
   * @param signature Assinatura recebida no header
   * @param signatureVersion Versão da assinatura
   * @param requestBody Corpo da requisição como string
   * @param method Método HTTP da requisição
   * @param uri URI completa da requisição
   * @param timestamp Timestamp da requisição
   * @returns boolean indicando se a assinatura é válida
   */
  validateWebhookSignature(
    signature: string,
    signatureVersion: string,
    requestBody: string,
    method = 'POST',
    uri = '',
    timestamp = ''
  ): boolean {
    return this.hubspotService.validateWebhookSignature(
      signature,
      signatureVersion,
      requestBody,
      method,
      uri,
      timestamp
    );
  }

  /**
   * Processa o webhook recebido do HubSpot
   * @param payload Payload do webhook
   */
  async processWebhook(payload: any): Promise<void> {
    await this.hubspotService.processWebhook(payload);
  }
}
