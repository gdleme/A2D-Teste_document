import { Body, Controller, HttpStatus, Inject, Logger, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { type INetOfficeWebhookService, INetOfficeWebhookServiceToken } from '../services';

@Controller('netoffice-webhook')
export class NetOfficeWebhookController {
  private readonly logger = new Logger(NetOfficeWebhookController.name);

  constructor(
    @Inject(INetOfficeWebhookServiceToken)
    private readonly netOfficeWebhookService: INetOfficeWebhookService
  ) {}

  @Post()
  public async handleWebhook(@Body() payload: any, @Res() res: Response) {
    try {
      // Log do payload recebido
      const rawBody = JSON.stringify(payload);

      // Log dos headers para diagnóstico
      this.logger.log(`Payload recebido: ${rawBody} \n`);

      // Processar o webhook
      await this.netOfficeWebhookService.execute(payload);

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
