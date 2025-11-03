import type { ICreateServiceItemCostPriceDTO } from '../../../services/dtos';
import type { ServiceItemCostPrice } from '../../../services/entities/ServiceItemCostPrice';

export interface IServiceItemCostPriceRepository {
  create(data: ICreateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice>;
}
