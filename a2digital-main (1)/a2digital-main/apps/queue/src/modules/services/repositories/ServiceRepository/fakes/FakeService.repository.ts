import { Inject } from '@nestjs/common';
import type { ICreateServiceDTO } from 'src/modules/services/dtos/ICreateService.dto';
import type { Service } from 'src/modules/services/entities/Service';
import type { IServiceItemCostPriceRepository } from '../../ServiceItemCostPriceRepository/IServiceItemCostPrice.repository';
import type { IServiceItemCostRepository } from '../../ServiceItemCostRepository/IServiceItemCost.repository';
import type { IServiceItemPriceRepository } from '../../ServiceItemPriceRepository/IServiceItemPrice.repository';
import type { IServiceItemRepository } from '../../ServiceItemRepository/IServiceItem.repository';
import type { IServiceRepository } from '../IService.repository';

export class FakeServiceRepository implements IServiceRepository {
  constructor(
    @Inject('IServiceItemRepository') private serviceItemRepository: IServiceItemRepository,
    @Inject('IServiceItemPriceRepository') private serviceItemPriceRepository: IServiceItemPriceRepository,
    @Inject('IServiceItemCostRepository') private serviceItemCostRepository: IServiceItemCostRepository,
    @Inject('IServiceItemCostPriceRepository') private serviceItemCostPriceRepository: IServiceItemCostPriceRepository
  ) {}

  private services: Service[] = [];

  public async createService(data: ICreateServiceDTO): Promise<Service> {
    const id = Math.floor(Math.random() * 20);
    const currentDate = new Date();

    const service = {
      id: id,
      idNav: id.toString(),
      externalId: data.externalId || null,
      title: data.title,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };
    this.services.push(service);

    return service;
  }

  public async findById(id: number): Promise<Service | null> {
    return this.services.find((service) => service.id === id) || null;
  }
}
