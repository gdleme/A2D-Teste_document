import type { ICreateOrderItemDTO } from '../../dtos';
import type { OrderItem } from '../../entities';

export interface IOrderItemsRepository {
  create(data: ICreateOrderItemDTO): Promise<OrderItem>;
  findByOrderId(orderId: number): Promise<OrderItem[]>;
}
