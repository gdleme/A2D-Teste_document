import type { ICreateServiceItemCostDTO } from '../../dtos';
import type { ServiceItemCost } from '../../entities/ServiceItemCost';

export interface IServiceItemCostRepository {
  create(data: ICreateServiceItemCostDTO): Promise<ServiceItemCost>;
  findOrCreateByServiceItemAndTitle(data: ICreateServiceItemCostDTO): Promise<ServiceItemCost>;
  findByServiceItemId(serviceItemId: number): Promise<ServiceItemCost[] | null>;
}
