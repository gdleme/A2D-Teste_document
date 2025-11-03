import type { ICreateServiceItemPriceDTO } from '../../../services/dtos';
import type { ServiceItemPrice } from '../../../services/entities/ServiceItemPrice';

export interface IServiceItemPriceRepository {
  create(data: ICreateServiceItemPriceDTO): Promise<ServiceItemPrice>;
}
