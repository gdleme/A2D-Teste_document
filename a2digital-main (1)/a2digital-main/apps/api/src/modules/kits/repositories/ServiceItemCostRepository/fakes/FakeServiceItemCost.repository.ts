import { randomUUID } from 'crypto';
import type { ICreateServiceItemCostDTO } from 'src/modules/kits/dtos';
import type { ServiceItemCost } from 'src/modules/kits/entities/ServiceItemCost';
import type { IServiceItemCostRepository } from '../IServiceItemCost.repository';

export class FakeServiceItemCostRepository implements IServiceItemCostRepository {
  private serviceItemCosts: ServiceItemCost[] = [];

  public async create(data: ICreateServiceItemCostDTO): Promise<ServiceItemCost> {
    const currentDate = new Date();

    const serviceItemCostData: ServiceItemCost = {
      id: this.serviceItemCosts.length + 1,
      idNav: randomUUID(),
      serviceItemId: data.serviceItemId,
      title: data.title,
      externalId: data.externalId,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };

    this.serviceItemCosts.push(serviceItemCostData);

    return serviceItemCostData;
  }

  public async findOrCreateByServiceItemAndTitle(
    data: ICreateServiceItemCostDTO
  ): Promise<ServiceItemCost> {
    const serviceItemExists = this.serviceItemCosts.find(
      (item) => item.serviceItemId === data.serviceItemId && item.title === data.title
    );

    if (serviceItemExists) {
      return serviceItemExists;
    }

    return this.create(data);
  }

  public async findByServiceItemId(serviceItemId: number): Promise<ServiceItemCost[] | null> {
    const serviceItemCosts = this.serviceItemCosts.filter(
      (serviceItemCost) => serviceItemCost.serviceItemId === serviceItemId
    );

    if (serviceItemCosts.length === 0) {
      return null;
    }

    return serviceItemCosts;
  }
}
