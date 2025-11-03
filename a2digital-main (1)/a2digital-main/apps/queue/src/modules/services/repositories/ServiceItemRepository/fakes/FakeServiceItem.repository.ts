import { Inject } from '@nestjs/common';
import type { ICreateServiceItemDTO } from 'src/modules/services/dtos/ICreateServiceItem.dto';
import type { ServiceItem } from 'src/modules/services/entities/ServiceItem';
import type { IServiceItemCostPriceRepository } from '../../ServiceItemCostPriceRepository/IServiceItemCostPrice.repository';
import type { IServiceItemCostRepository } from '../../ServiceItemCostRepository/IServiceItemCost.repository';
import type { IServiceItemPriceRepository } from '../../ServiceItemPriceRepository/IServiceItemPrice.repository';
import type { IServiceItemRepository } from '../IServiceItem.repository';

export class FakeServiceItemRepository implements IServiceItemRepository {
  constructor(
    @Inject('IServiceItemPriceRepository') private serviceItemPriceRepository: IServiceItemPriceRepository,
    @Inject('IServiceItemCostRepository') private serviceItemCostRepository: IServiceItemCostRepository,
    @Inject('IServiceItemCostPriceRepository') private serviceItemCostPriceRepository: IServiceItemCostPriceRepository
  ) {}

  private serviceItems: ServiceItem[] = [];

  public async createServiceItem(data: ICreateServiceItemDTO): Promise<ServiceItem> {
    const id = Math.floor(Math.random() * 20);

    const serviceItemData: ServiceItem = {
      id: id,
      idNav: id.toString(),
      externalId: data.externalId,
      title: data.title,
      serviceId: data.serviceId,
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date()
    };

    this.serviceItems.push(serviceItemData);

    return serviceItemData;
  }

  public async findByServiceId(serviceId: number): Promise<ServiceItem[]> {
    return this.serviceItems.filter((serviceItem) => serviceItem.serviceId === serviceId);
  }
}
