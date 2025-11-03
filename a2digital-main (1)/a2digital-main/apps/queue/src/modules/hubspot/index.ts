import { HubspotModule as ExternalHubspotModule, HubspotService } from '@a2digital/hubspot';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule, InjectQueue } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import type { Queue } from 'bullmq';
import { NetOfficeCustomService } from 'netoffice_custom';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { NetOfficeAPI } from 'src/shared/providers';
import { CheckPendingHubspotIntegrationsProcessor } from './processors/CheckPendingHubspotIntegrationsProcessor';
import { ProcessHubspotIntegrationProcessor } from './processors/ProcessHubspotIntegrationProcessor';
import { HubspotIntegrationService } from './services/HubspotIntegrationService/implementations/HubspotIntegrationService';
import { PostgresHubSpotDealOwnersRepository } from './storage/repositories/implementations/PostgresHubSpotDealOwnersRepository';
import { HubSpotDealQuotesRepository } from './storage/repositories/implementations/PostgresHubspotDealQuotesRepository';
import { PostgresHubspotIntegrationsRepository } from './storage/repositories/implementations/PostgresHubspotIntegrationsRepository';
import { IHubSpotDealOwnersRepositoryToken } from './storage/repositories/interfaces/IHubSpotDealOwnersRepository';
import { IHubSpotDealQuotesRepositoryToken } from './storage/repositories/interfaces/IHubspotDealQuotesRepository';

const checkPendingHubspotIntegrationsQueueName = 'CheckPendingHubspotIntegrations';
const processHubspotIntegrationQueueName = 'ProcessHubspotIntegration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    ExternalHubspotModule.register(),
    BullModule.registerQueue({
      name: checkPendingHubspotIntegrationsQueueName
    }),
    BullModule.registerQueue({
      name: processHubspotIntegrationQueueName
    }),

    BullBoardModule.forFeature({
      name: checkPendingHubspotIntegrationsQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: processHubspotIntegrationQueueName,
      adapter: BullMQAdapter
    })
  ],
  controllers: [],
  providers: [
    PrismaService,
    HubspotService,
    NetOfficeCustomService,
    {
      provide: 'IApiProvider',
      useClass: NetOfficeAPI
    },
    {
      provide: 'IHubspotIntegrationsRepository',
      useClass: PostgresHubspotIntegrationsRepository
    },
    {
      provide: IHubSpotDealOwnersRepositoryToken,
      useClass: PostgresHubSpotDealOwnersRepository
    },
    {
      provide: IHubSpotDealQuotesRepositoryToken,
      useClass: HubSpotDealQuotesRepository
    },
    HubspotIntegrationService,
    CheckPendingHubspotIntegrationsProcessor,
    ProcessHubspotIntegrationProcessor
  ],
  exports: [
    HubspotIntegrationService,
    'IHubspotIntegrationsRepository',
    IHubSpotDealOwnersRepositoryToken,
    IHubSpotDealQuotesRepositoryToken
  ]
})
export class HubspotModule {
  constructor(
    @InjectQueue(checkPendingHubspotIntegrationsQueueName)
    private readonly checkPendingHubspotIntegrationsQueue: Queue
  ) {
    this.checkPendingHubspotIntegrationsQueue.add(
      'CheckPendingHubspotIntegrations',
      {},
      {
        repeat: {
          every: 1000 * 60 * 5 // milissegundos * segundos * minutos
        }
      }
    );
  }
}
