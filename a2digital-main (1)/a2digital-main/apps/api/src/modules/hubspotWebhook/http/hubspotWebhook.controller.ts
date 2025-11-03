import {
  Body,
  Controller,
  Headers,
  HttpStatus,
  Inject,
  Logger,
  Post,
  Req,
  Res
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { HubspotWebhookService } from '../services/hubspotWebhook.service';

@Controller('hubspot-webhook')
export class HubspotWebhookController {
  private readonly logger = new Logger(HubspotWebhookController.name);

  constructor(
    @Inject(HubspotWebhookService) private readonly hubspotWebhookService: HubspotWebhookService
  ) {}

  @Post()
  async handleWebhook(
    @Body() payload: any,
    @Headers() headers: any,
    @Res() res: Response,
    @Req() req: Request
  ) {
    try {
      // Log do payload recebido

      // Log dos headers para diagnóstico

      // Obter o corpo da requisição como string para validação da assinatura
      // Importante: usar o corpo exato como recebido pelo Hubspot
      const rawBody = JSON.stringify(payload);

      // Log do corpo da requisição para diagnóstico

      // Obter dados adicionais para validação v3
      const method = req.method;

      const hostname = headers['x-forwarded-host'] || req.headers.host;

      const protocol = headers['x-forwarded-proto'] || 'https';

      const uri = `${protocol}://${hostname}${req.originalUrl}`;

      const timestamp = headers['x-hubspot-request-timestamp'];

      // Verificar a assinatura v3 (seguindo a documentação)
      const signatureV3 = headers['x-hubspot-signature-v3'];

      if (!signatureV3) {
        this.logger.warn('Assinatura V3 não fornecida');
        return res.status(HttpStatus.UNAUTHORIZED).json({
          message: 'Assinatura V3 não fornecida'
        });
      }

      const isValid = this.hubspotWebhookService.validateWebhookSignature(
        signatureV3,
        'v3',
        rawBody,
        method,
        uri,
        timestamp
      );

      if (!isValid) {
        this.logger.warn('Assinatura inválida');
        return res.status(HttpStatus.UNAUTHORIZED).json({
          message: 'Assinatura inválida'
        });
      }

      // Processar o webhook - pode ser um array ou objeto único
      if (Array.isArray(payload)) {
        // Se for um array, processar cada item
        for (const item of payload) {
          await this.hubspotWebhookService.processWebhook(item);
        }
      } else {
        // Se for um objeto único, processar diretamente
        await this.hubspotWebhookService.processWebhook(payload);
      }

      return res.status(HttpStatus.OK).json({
        message: 'Webhook recebido com sucesso'
      });
    } catch (error) {
      this.logger.error(`Erro ao processar webhook: ${error.message}`, error.stack);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Erro ao processar webhook',
        error: error.message
      });
    }
  }
}
