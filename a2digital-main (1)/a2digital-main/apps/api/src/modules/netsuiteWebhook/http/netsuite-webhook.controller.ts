import { Body, Controller, Headers, HttpStatus, Logger, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';

@Controller('netsuite-webhook')
export class NetSuiteWebhookController {
  private readonly logger = new Logger(NetSuiteWebhookController.name);

  @Post()
  public async handleWebhook(
    @Body() payload: any,
    @Headers() headers: any,
    @Res() res: Response,
    @Req() req: Request
  ) {
    try {
      // Log do payload recebido

      // Log dos headers para diagnóstico
      const rawBody = JSON.stringify(payload);

      // Log do corpo da requisição para diagnóstico
      this.logger.log(`Requisição recebida: ${req.method} ${req.originalUrl}`);

      this.logger.log(`Payload recebido: ${rawBody}`);

      this.logger.log(`Headers recebidos: ${JSON.stringify(headers)}`);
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
