import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule, InjectQueue } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import type { Queue } from 'bullmq';
import { NetOfficeCustomModule } from 'netoffice_custom';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CreateOrderOnNetOfficeProcessor } from './processors';
import { OrdersRepository } from './repositories/OrdersRepository/implementations/Orders.repository';
import { OrderService } from './services';

const CreateOrderOnNetOfficeQueueName = 'CreateOrderOnNetOffice';

@Module({
  imports: [
    BullModule.registerQueue({
      name: CreateOrderOnNetOfficeQueueName
    }),

    BullBoardModule.forFeature({
      name: CreateOrderOnNetOfficeQueueName,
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
    NetOfficeCustomModule
  ],
  controllers: [],
  providers: [
    PrismaService,
    {
      provide: 'IOrdersRepository',
      useClass: OrdersRepository
    },
    OrderService,
    CreateOrderOnNetOfficeProcessor
  ],
  exports: [OrderService, 'IOrdersRepository']
})
export class OrderModule {
  constructor(
    @InjectQueue(CreateOrderOnNetOfficeQueueName)
    private readonly createOrderOnNetOfficeQueue: Queue
  ) {
    // this.createOrderOnNetOfficeQueue.add(
    //   'CreateOrderOnNetOffice',
    //   {},
    //   {
    //     repeat: {
    //       pattern: '0 */10 * * * *'
    //     }
    //   }
    // );

    this.createOrderOnNetOfficeQueue.removeRepeatable('CreateOrderOnNetOffice', {
      pattern: '0 */10 * * * *'
    });
  }
}
