import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule, InjectQueue } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import type { Queue } from 'bullmq';
import { MailModule } from 'mail';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { ExpiredPriceTableProcessor } from './processors/ExpiredPriceTableProcessor';
import { CompanyPriceTableService } from './service/CompanyPriceTableService/implementations/CompanyPriceTableService';
import { PostgresCompanyPriceTableRepository } from './storage/repositories';

const expiredPriceTableQueueName = 'ExpiredPriceTable';

@Module({
  imports: [
    BullModule.registerQueue({
      name: expiredPriceTableQueueName
    }),

    BullBoardModule.forFeature({
      name: expiredPriceTableQueueName,
      adapter: BullMQAdapter
    }),
    ClientsModule.register([
      {
        name: 'NOTIFICATIONS_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST || 'localhost',
          port: Number.parseInt(process.env.REDIS_PORT) || 6379,
          username: process.env.REDIS_USERNAME || '',
          password: process.env.REDIS_PASSWORD || 'redis'
        }
      }
    ]),
    MailModule
  ],
  controllers: [],
  providers: [
    PrismaService,
    {
      provide: 'ICompanyPriceTableRepository',
      useClass: PostgresCompanyPriceTableRepository
    },
    CompanyPriceTableService,
    ExpiredPriceTableProcessor
  ],
  exports: [CompanyPriceTableService, 'ICompanyPriceTableRepository']
})
export class PriceTableModule {
  constructor(
    @InjectQueue(expiredPriceTableQueueName)
    private readonly expiredPriceTableQueue: Queue
  ) {
    this.expiredPriceTableQueue.add(
      'ExpiredPriceTable',
      {},
      {
        repeat: {
          pattern: '0 0 8 * * *'
        }
      }
    );
  }
}
