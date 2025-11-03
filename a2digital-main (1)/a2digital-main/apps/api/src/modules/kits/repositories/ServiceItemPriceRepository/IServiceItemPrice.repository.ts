import type { ICreateServiceItemPriceDTO, IUpdateServiceItemPriceDTO } from '../../dtos';
import type { ServiceItemPrice } from '../../entities/ServiceItemPrice';

export interface IServiceItemPriceRepository {
  create(data: ICreateServiceItemPriceDTO): Promise<ServiceItemPrice>;
  createOrUpdateByFilters(data: ICreateServiceItemPriceDTO): Promise<ServiceItemPrice>;
  findByServiceItemId(serviceItemId: number): Promise<ServiceItemPrice[] | null>;
  findByIdNav(idNav: string): Promise<ServiceItemPrice | null>;
  findByFilters(
    serviceItemId: number,
    priceTableId: number,
    cityId: number
  ): Promise<ServiceItemPrice[]>;
  update(serviceItemPriceId: string, data: IUpdateServiceItemPriceDTO): Promise<ServiceItemPrice>;
  deleteMany(priceTableId: number): Promise<void>;
}
