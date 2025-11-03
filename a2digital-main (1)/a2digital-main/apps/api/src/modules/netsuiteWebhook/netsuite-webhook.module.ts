import { Module } from '@nestjs/common';
import { NetSuiteWebhookController } from './http/netsuite-webhook.controller';

@Module({
  controllers: [NetSuiteWebhookController],
  providers: [],
  exports: []
})
export class NetSuiteWebhookModule {}
