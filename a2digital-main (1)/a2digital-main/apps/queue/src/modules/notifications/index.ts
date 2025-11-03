import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule, InjectQueue } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import type { Queue } from 'bullmq';
import { MailModule } from 'mail';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { SendMailNotificationProcessor } from './processors/SendMailNotificationProcessor';
import { SendMailNotificationsProcessor } from './processors/SendMailNotificationsProcessor';
import { NotificationsService } from './services/NotificationsService/implementations/NotificationsService';
import { PostgresNotificationsRepository } from './storage/repositories';

const sendMailNotificationsQueueName = 'SendMailNotifications';
const sendMailNotificationQueueName = 'SendMailNotification';

@Module({
  imports: [
    BullModule.registerQueue({
      name: sendMailNotificationsQueueName
    }),
    BullModule.registerQueue({
      name: sendMailNotificationQueueName
    }),

    BullBoardModule.forFeature({
      name: sendMailNotificationsQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: sendMailNotificationQueueName,
      adapter: BullMQAdapter
    }),
    MailModule
  ],
  controllers: [],
  providers: [
    PrismaService,
    {
      provide: 'INotificationsRepository',
      useClass: PostgresNotificationsRepository
    },
    NotificationsService,
    SendMailNotificationsProcessor,
    SendMailNotificationProcessor
  ],
  exports: [NotificationsService, 'INotificationsRepository']
})
export class NotificationsModule {
  constructor(
    @InjectQueue(sendMailNotificationsQueueName)
    private readonly sendMailNotificationsQueue: Queue
  ) {
    this.sendMailNotificationsQueue.add(
      'SendMailNotifications',
      {},
      {
        repeat: {
          every: 1000 * 60 * 5 // milissegundos * segundos * minutos
        }
      }
    );
  }
}
