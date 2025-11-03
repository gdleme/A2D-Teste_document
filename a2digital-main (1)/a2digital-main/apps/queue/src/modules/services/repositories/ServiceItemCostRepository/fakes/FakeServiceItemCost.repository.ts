import { randomUUID } from 'crypto';
import type { ICreateServiceItemCostDTO } from 'src/modules/services/dtos';
import type { ServiceItemCost } from 'src/modules/services/entities/ServiceItemCost';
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
}
