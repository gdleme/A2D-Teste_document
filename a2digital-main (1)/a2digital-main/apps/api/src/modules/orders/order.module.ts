import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { OrderFormatter } from './helpers/OrderFormatter/order.formatter';
import { OrderItemsRepository, OrdersRepository } from './repositories';

@Module({
  imports: [],
  controllers: [],
  providers: [
    PrismaService,
    OrderFormatter,
    {
      provide: 'IOrdersRepository',
      useClass: OrdersRepository
    },
    {
      provide: 'IOrderItemsRepository',
      useClass: OrderItemsRepository
    }
  ],
  exports: ['IOrdersRepository', 'IOrderItemsRepository', OrderFormatter]
})
export class OrderModule {}
