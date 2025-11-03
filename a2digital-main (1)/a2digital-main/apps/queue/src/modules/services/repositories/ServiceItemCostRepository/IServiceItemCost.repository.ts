import type { ICreateServiceItemCostDTO } from '../../../services/dtos';
import type { ServiceItemCost } from '../../../services/entities/ServiceItemCost';

export interface IServiceItemCostRepository {
  create(data: ICreateServiceItemCostDTO): Promise<ServiceItemCost>;
}
