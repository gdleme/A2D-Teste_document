import { IReportServiceToken, ReportsService } from '@a2digital/reports';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule, InjectQueue } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import type { Queue } from 'bullmq';
import { MailModule } from 'mail';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { StorageModule } from 'storage';
import { CompanyModule } from '../companies/company.module';
import { TaskModule } from '../tasks/task.module';
import {
  CheckPendingReportsProcessor,
  CheckPendingReportsQueueName
} from './processors/CheckPendingReports.processor';
import {
  ProcessReportProcessor,
  ProcessReportProcessorQueueName
} from './processors/ProcessReport.processor';
import {
  RecoveryReportsProcessor,
  RecoveryReportsProcessorQueueName
} from './processors/RecoveryReports.processor';
import {
  CheckPendingReportsService,
  ICheckPendingReportsServiceToken
} from './services/CheckPendingReportsService';
import {
  GenerateReportService,
  IGenerateReportServiceToken
} from './services/GenerateReportService';
import {
  IRecoveryReportsServiceToken,
  RecoveryReportsService
} from './services/RecoveryReportsService';
import {
  IReportsRepositoryToken,
  ReportsRepository
} from './storage/repositories/ReportsRepository';

@Module({
  imports: [
    BullModule.registerQueue({
      name: CheckPendingReportsQueueName
    }),
    BullBoardModule.forFeature({
      name: CheckPendingReportsQueueName,
      adapter: BullMQAdapter
    }),
    BullModule.registerQueue({
      name: ProcessReportProcessorQueueName
    }),
    BullBoardModule.forFeature({
      name: ProcessReportProcessorQueueName,
      adapter: BullMQAdapter
    }),
    BullModule.registerQueue({
      name: RecoveryReportsProcessorQueueName
    }),
    BullBoardModule.forFeature({
      name: RecoveryReportsProcessorQueueName,
      adapter: BullMQAdapter
    }),
    MailModule,
    CompanyModule,
    TaskModule,
    StorageModule
  ],
  providers: [
    // Processors
    ProcessReportProcessor,
    RecoveryReportsProcessor,
    CheckPendingReportsProcessor,
    // Repositories
    {
      provide: IReportsRepositoryToken,
      useClass: ReportsRepository
    },

    // Services
    PrismaService,
    {
      provide: IReportServiceToken,
      useFactory: async () => new ReportsService()
    },
    {
      provide: ICheckPendingReportsServiceToken,
      useClass: CheckPendingReportsService
    },
    {
      provide: IGenerateReportServiceToken,
      useClass: GenerateReportService
    },
    {
      provide: IRecoveryReportsServiceToken,
      useClass: RecoveryReportsService
    }
  ]
})
export class ReportsModule {
  constructor(
    @InjectQueue(CheckPendingReportsQueueName)
    private readonly checkPendingReportsQueue: Queue,

    @InjectQueue(RecoveryReportsProcessorQueueName)
    private readonly processReportProcessor: Queue
  ) {
    this.checkPendingReportsQueue.add(
      CheckPendingReportsQueueName,
      {},
      {
        repeat: {
          pattern: '0 */10 * * * *' // Padrão cron: Executa todos os 10 minutos
        }
      }
    );

    this.processReportProcessor.add(
      RecoveryReportsProcessorQueueName,
      {},
      {
        repeat: {
          pattern: '0 0 * * * *' // A cada 1 hora, no minuto 0
        }
      }
    );
  }
}
