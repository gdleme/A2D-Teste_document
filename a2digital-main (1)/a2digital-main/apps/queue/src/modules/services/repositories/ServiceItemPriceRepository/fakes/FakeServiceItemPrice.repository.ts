import { randomUUID } from 'crypto';
import type { ICreateServiceItemPriceDTO } from 'src/modules/services/dtos';
import type { ServiceItemPrice } from 'src/modules/services/entities/ServiceItemPrice';
import type { IServiceItemPriceRepository } from '../IServiceItemPrice.repository';

export class FakeServiceItemPriceRepository implements IServiceItemPriceRepository {
  private serviceItemPrices: ServiceItemPrice[] = [];

  public async create(data: ICreateServiceItemPriceDTO): Promise<ServiceItemPrice> {
    const currentDate = new Date();

    const serviceItemPriceData: ServiceItemPrice = {
      id: this.serviceItemPrices.length + 1,
      idNav: randomUUID(),
      serviceItemId: data.serviceItemId,
      priceTableId: data.priceTableId,
      price: data.price,
      cityId: data.cityId || null,
      stateId: data.stateId || null,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };

    this.serviceItemPrices.push(serviceItemPriceData);

    return serviceItemPriceData;
  }
}
