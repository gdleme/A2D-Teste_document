import { Module, forwardRef } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MailModule } from 'mail';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { AddressesModule } from '../addresses/addresses.module';
import { NotificationsModule } from '../notifications';
import { OrderModule } from '../orders/order.module';
import { PriceTableModule } from '../priceTable/priceTable.module';
import { ProjectModule } from '../projects/project.module';
import { TaskModule } from '../tasks/task.module';
import { UserModule } from '../users/user.module';
import { KitFormatter } from './helpers';
import { KitController } from './http';
import {
  KitRepository,
  ServiceItemCostPriceRepository,
  ServiceItemCostRepository,
  ServiceItemPriceRepository,
  ServiceItemRepository
} from './repositories';
import { KitService } from './services';

@Module({
  imports: [
    UserModule,
    AddressesModule,
    forwardRef(() => PriceTableModule),
    ProjectModule,
    TaskModule,
    MailModule,
    NotificationsModule,
    OrderModule,
    ClientsModule.register([
      {
        name: 'NOTIFICATIONS_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST,
          port: Number.parseInt(process.env.REDIS_PORT),
          username: process.env.REDIS_USERNAME,
          password: process.env.REDIS_PASSWORD
        }
      }
    ])
  ],
  controllers: [KitController],
  providers: [
    KitService,
    KitFormatter,
    PrismaService,
    {
      provide: 'IKitRepository',
      useClass: KitRepository
    },
    {
      provide: 'IServiceItemRepository',
      useClass: ServiceItemRepository
    },
    {
      provide: 'IServiceItemPriceRepository',
      useClass: ServiceItemPriceRepository
    },
    {
      provide: 'IServiceItemCostRepository',
      useClass: ServiceItemCostRepository
    },
    {
      provide: 'IServiceItemCostPriceRepository',
      useClass: ServiceItemCostPriceRepository
    }
  ],
  exports: [
    'IKitRepository',
    'IServiceItemRepository',
    'IServiceItemPriceRepository',
    'IServiceItemCostRepository',
    'IServiceItemCostPriceRepository'
  ]
})
export class KitModule {}
