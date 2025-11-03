import { HubspotModule } from '@a2digital/hubspot';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LogModule } from 'log';

import { HubspotWebhookController } from './http/hubspotWebhook.controller';
import { HubspotWebhookService } from './services/hubspotWebhook.service';

@Module({
  imports: [ConfigModule.forRoot({}), LogModule, HubspotModule.register()],
  controllers: [HubspotWebhookController],
  providers: [HubspotWebhookService],
  exports: [HubspotWebhookService]
})
export class HubspotWebhookModule {}
