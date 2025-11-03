import { randomUUID } from 'crypto';
import type { ICreateOrderDTO } from 'src/modules/orders/dtos/ICreateOrder.dto';
import type { Order } from 'src/modules/orders/entities';
import type { IOrdersRepository } from '../IOrders.repository';

export class FakeOrdersRepository implements IOrdersRepository {
  private orders: Order[] = [];

  public async create(data: ICreateOrderDTO): Promise<Order> {
    const currentDate = new Date();

    const order: Order = {
      id: this.orders.length + 1,
      idNav: randomUUID(),
      companyId: data.companyId,
      userId: data.userId,
      kitId: data.kitId,
      cityId: data.cityId,
      total: data.total,
      netofficeIntegration: false,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    this.orders.push(order);

    return order;
  }
}
