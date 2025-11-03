import type { IUpdateServiceItemCostPriceDTO } from 'src/modules/priceTable/dtos';
import type { ICreateServiceItemCostPriceDTO } from '../../dtos';
import type { ServiceItemCostPrice } from '../../entities/ServiceItemCostPrice';

export interface IServiceItemCostPriceRepository {
  create(data: ICreateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice>;
  createOrUpdateByFilters(data: ICreateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice>;
  findByServiceItemCostId(serviceItemCostsId: number): Promise<ServiceItemCostPrice[] | null>;
  findByIdNav(serviceItemCostId: string): Promise<ServiceItemCostPrice | null>;
  update(data: IUpdateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice>;
  findByFilters(
    serviceItemCostsId: number,
    priceTableId: number,
    cityId: number
  ): Promise<ServiceItemCostPrice[]>;
  deleteMany(priceTableId: number): Promise<void>;
}
