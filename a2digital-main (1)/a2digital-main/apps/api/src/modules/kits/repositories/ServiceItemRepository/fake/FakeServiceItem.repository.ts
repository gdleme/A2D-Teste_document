import { Inject } from '@nestjs/common';
import type { ICreateServiceItemDTO } from 'src/modules/kits/dtos/ICreateServiceItem.dto';
import type { ServiceItem } from 'src/modules/kits/entities/ServiceItem';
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
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date()
    };

    this.serviceItems.push(serviceItemData);

    return serviceItemData;
  }

  public async findByExternalId(externalId: string): Promise<ServiceItem | null> {
    const serviceItemExists = this.serviceItems.find(item => item.externalId === externalId);

    if (!serviceItemExists) {
      return null;
    }

    const serviceItemPrices = await this.serviceItemPriceRepository.findByServiceItemId(serviceItemExists.id);

    const serviceItemCosts = await this.serviceItemCostRepository.findByServiceItemId(serviceItemExists.id);

    if (serviceItemCosts && serviceItemCosts.length !== 0) {
      for (let i = 0; i < serviceItemCosts.length; i++) {
        const serviceItemCost = serviceItemCosts[i];

        const serviceItemCostPrices = await this.serviceItemCostPriceRepository.findByServiceItemCostId(serviceItemCost.id);

        serviceItemCosts[i] = Object.assign({ ...serviceItemCost }, { serviceItemCostPrices });
      }
    }

    return Object.assign({ ...serviceItemExists }, { serviceItemPrices, serviceItemCosts });
  }

  public async findOrCreateByExternalId(data: ICreateServiceItemDTO): Promise<ServiceItem> {
    const serviceItemExists = this.serviceItems.find(item => item.externalId === data.externalId);

    if (serviceItemExists) {
      return serviceItemExists;
    }

    const serviceItem = this.createServiceItem(data);

    return serviceItem;
  }

  public async findByServiceId(serviceId: number): Promise<ServiceItem[]> {
    return this.serviceItems.filter(item => item.id === serviceId);
  }
}