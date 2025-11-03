import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule, InjectQueue } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import type { Queue } from 'bullmq';
import { MailService } from 'mail';
import { SintegraWSModule } from 'sintegraws';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import { CompanyModule } from '../companies/company.module';
import { UserModule } from '../users/user.module';
import {
  GovernanceHistoryStateRegistrationProcessor,
  GovernanceHistoryStateRegistrationProcessorQueueName
} from './processors/GovernanceHistoryStateRegistrationProcessor';
import {
  HistoryGovernanceLicenseProcessor,
  processHistoryGovernanceQueueName
} from './processors/HistoryGovernanceLicensesProcessor';
import {
  CheckGovernanceStateRegistrationService,
  ICheckGovernanceStateRegistrationServiceToken
} from './services/GovernanceService';
import { FindHistoryGovernanceLicensesService } from './services/HistoryGovernanceLicense';
import {
  GovernanceHistoryStateRegistrationRepository,
  IGovernanceHistoryStateRegistrationRepositoryToken
} from './storage/repositories/GovernanceHistoryStateRegistration';
import {
  GovernancesRepository,
  IGovernancesRepositoryToken
} from './storage/repositories/GovernancesRepository';
import { HistoryGovernanceLicensesRepository } from './storage/repositories/HistoryGovernanceLicense';

@Module({
  imports: [
    BullModule.registerQueue({
      name: processHistoryGovernanceQueueName
    }),
    BullModule.registerQueue({
      name: GovernanceHistoryStateRegistrationProcessorQueueName
    }),
    BullBoardModule.forFeature({
      name: processHistoryGovernanceQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: GovernanceHistoryStateRegistrationProcessorQueueName,
      adapter: BullMQAdapter
    }),
    UserModule,
    CompanyModule,
    SintegraWSModule
  ],
  providers: [
    PrismaService,
    MailService,
    HistoryGovernanceLicenseProcessor,
    GovernanceHistoryStateRegistrationProcessor,
    {
      provide: IGovernancesRepositoryToken,
      useClass: GovernancesRepository
    },
    {
      provide: IGovernanceHistoryStateRegistrationRepositoryToken,
      useClass: GovernanceHistoryStateRegistrationRepository
    },
    {
      provide: 'IHistoryGovernanceLicensesRepository',
      useClass: HistoryGovernanceLicensesRepository
    },

    {
      provide: 'IFindHistoryGovernanceLicensesService',
      useClass: FindHistoryGovernanceLicensesService
    },
    {
      provide: ICheckGovernanceStateRegistrationServiceToken,
      useClass: CheckGovernanceStateRegistrationService
    }
  ],
  exports: ['IHistoryGovernanceLicensesRepository']
})
export class GovernanceModule {
  constructor(
    @InjectQueue(processHistoryGovernanceQueueName)
    private readonly sendMailNotificationsQueue: Queue,

    @InjectQueue(GovernanceHistoryStateRegistrationProcessorQueueName)
    private readonly governanceHistoryStateRegistrationProcessor: Queue
  ) {
    this.sendMailNotificationsQueue.add(
      'ExpiredHistoryGovernanceLicense',
      {},
      {
        repeat: {
          pattern: '0 0 8 * * *' // Padrão cron: Executa todos os dias às 08:00
        }
      }
    );

    this.governanceHistoryStateRegistrationProcessor.add(
      'CheckStateRegistrationWeekly',
      {},
      {
        repeat: {
          pattern: '0 0 11 * * 1' // Executa toda segunda-feira às 08:00
        }
      }
    );
  }
}
