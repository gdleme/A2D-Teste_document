import type { ICreateOrderDTO } from '../../dtos';
import type { Order } from '../../entities';

export interface IOrdersRepository {
  create(data: ICreateOrderDTO): Promise<Order>;
}
