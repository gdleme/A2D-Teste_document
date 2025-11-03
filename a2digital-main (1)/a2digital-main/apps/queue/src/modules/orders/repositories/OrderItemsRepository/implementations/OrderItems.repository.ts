import { Injectable } from '@nestjs/common';
import type { ICreateOrderItemDTO } from 'src/modules/orders/dtos';
import type { OrderItem } from 'src/modules/orders/entities';
import type { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IOrderItemsRepository } from '../IOrderItems.repository';

@Injectable()
export class OrderItemsRepository implements IOrderItemsRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: ICreateOrderItemDTO): Promise<OrderItem> {
    return this.prisma.orderItem.create({
      data: {
        orderId: data.orderId,
        serviceItemId: data.serviceItemId,
        total: data.total,
        cost: data.cost,
        orderItemCosts: {
          createMany: {
            data: data.orderItemCosts.map((orderItemCost) => ({
              serviceItemCostId: orderItemCost.serviceItemCostId,
              total: orderItemCost.total
            }))
          }
        }
      }
    });
  }

  async findByOrderId(orderId: number): Promise<OrderItem[]> {
    return this.prisma.orderItem.findMany({
      where: {
        orderId
      }
    });
  }
}
