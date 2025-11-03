import { NetOfficeModule } from '@a2digital/netoffice';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LogModule } from 'log';
import { NetOfficeWebhookController } from './http/netoffice-webhook.controller';
import { INetOfficeWebhookServiceToken, NetOfficeWebhookService } from './services';

@Module({
  imports: [ConfigModule.forRoot({}), LogModule, NetOfficeModule],
  controllers: [NetOfficeWebhookController],
  providers: [
    {
      provide: INetOfficeWebhookServiceToken,
      useClass: NetOfficeWebhookService
    }
  ],
  exports: []
})
export class NetOfficeWebhookModule {}
