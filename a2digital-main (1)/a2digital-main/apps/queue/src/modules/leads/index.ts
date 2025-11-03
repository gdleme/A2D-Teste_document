import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule, InjectQueue } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import type { Queue } from 'bullmq';
import { MailModule } from 'mail';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { StorageModule } from 'storage';
import { ProcessLeadProcessor } from './processors/ProcessLeadProcessor';
import { ProcessLeadsProcessor } from './processors/ProcessLeadsProcessor';
import { LeadsService } from './services/LeadsService/implementations/LeadsService';
import { PostgresLeadsRepository } from './storage/repositories';

const processLeadsQueueName = 'ProcessLeads';
const processLeadQueueName = 'ProcessLead';

@Module({
  imports: [
    BullModule.registerQueue({
      name: processLeadsQueueName
    }),
    BullModule.registerQueue({
      name: processLeadQueueName
    }),

    BullBoardModule.forFeature({
      name: processLeadsQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: processLeadQueueName,
      adapter: BullMQAdapter
    }),
    MailModule,
    StorageModule
  ],
  controllers: [],
  providers: [
    PrismaService,
    {
      provide: 'ILeadsRepository',
      useClass: PostgresLeadsRepository
    },
    LeadsService,
    ProcessLeadsProcessor,
    ProcessLeadProcessor
  ],
  exports: [LeadsService, 'ILeadsRepository']
})
export class LeadsModule {
  constructor(
    @InjectQueue(processLeadsQueueName)
    private readonly processLeadsQueue: Queue
  ) {
    this.processLeadsQueue.add(
      'ProcessLeads',
      {},
      {
        repeat: {
          every: 1000 * 60 * 2 // milissegundos * segundos * minutos
        }
      }
    );
  }
}
