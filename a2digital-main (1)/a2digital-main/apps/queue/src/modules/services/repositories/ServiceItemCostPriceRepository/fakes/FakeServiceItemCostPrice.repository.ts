import { randomUUID } from 'node:crypto';
import type { ICreateServiceItemCostPriceDTO } from 'src/modules/services/dtos';
import type { ServiceItemCostPrice } from 'src/modules/services/entities/ServiceItemCostPrice';
import type { IServiceItemCostPriceRepository } from '../IServiceItemCostPrice.repository';

export class FakeServiceItemCostPriceRepository implements IServiceItemCostPriceRepository {
  private serviceItemCostPrices: ServiceItemCostPrice[] = [];

  public async create(data: ICreateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice> {
    const currentDate = new Date();

    const serviceItemCostPriceData: ServiceItemCostPrice = {
      id: this.serviceItemCostPrices.length + 1,
      idNav: randomUUID(),
      serviceItemCostsId: data.serviceItemCostsId,
      priceTableId: data.priceTableId,
      price: data.price,
      cityId: data.cityId || null,
      stateId: data.stateId || null,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };

    this.serviceItemCostPrices.push(serviceItemCostPriceData);

    return serviceItemCostPriceData;
  }
}
