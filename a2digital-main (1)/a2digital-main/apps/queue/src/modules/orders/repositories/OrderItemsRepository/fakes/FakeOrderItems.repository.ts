import { randomUUID } from 'crypto';
import type { ICreateOrderItemDTO } from 'src/modules/orders/dtos';
import type { OrderItem, OrderItemCost } from 'src/modules/orders/entities';
import type { IOrderItemsRepository } from '../IOrderItems.repository';

export class FakeOrderItemsRepository implements IOrderItemsRepository {
  private orderItems: OrderItem[] = [];
  private orderItemCosts: OrderItemCost[] = [];

  public async create(data: ICreateOrderItemDTO): Promise<OrderItem> {
    const currentDate = new Date();

    const orderItem: OrderItem = {
      id: this.orderItems.length + 1,
      idNav: randomUUID(),
      orderId: data.orderId,
      serviceItemId: data.serviceItemId,
      total: data.total,
      cost: data.cost,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    const orderItemCost: OrderItemCost[] = data.orderItemCosts.map((orderItemCost) => ({
      id: this.orderItemCosts.length + 1,
      idNav: randomUUID(),
      orderItemId: orderItem.id,
      serviceItemCostId: orderItemCost.serviceItemCostId,
      total: orderItemCost.total,
      createdAt: currentDate,
      updatedAt: currentDate
    }));

    this.orderItemCosts.push(...orderItemCost);
    this.orderItems.push({ ...orderItem, orderItemCosts: orderItemCost });

    return Object.assign(orderItem, { orderItemCosts: orderItemCost });
  }

  public async findByOrderId(orderId: number): Promise<OrderItem[]> {
    return this.orderItems.filter((orderItem) => orderItem.orderId === orderId);
  }
}
