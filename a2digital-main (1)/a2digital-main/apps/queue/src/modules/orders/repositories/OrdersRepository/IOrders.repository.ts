import type { ICreateOrderDTO } from '../../dtos';
import type { Order } from '../../entities';

export interface IOrdersRepository {
  findAllByNetofficeIntegrationFalse(): Promise<Order[]>;
  findByIdNav(id: string): Promise<Order>;
  updateNetOfficeIntegration(id: string): Promise<Order>;
  create(data: ICreateOrderDTO): Promise<Order>;
}
