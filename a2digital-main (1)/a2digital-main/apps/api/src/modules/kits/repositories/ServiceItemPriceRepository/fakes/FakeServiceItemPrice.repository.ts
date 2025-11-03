import { randomUUID } from 'crypto';
import type { ICreateServiceItemPriceDTO, IUpdateServiceItemPriceDTO } from 'src/modules/kits/dtos';
import type { ServiceItemPrice } from 'src/modules/kits/entities/ServiceItemPrice';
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

  public async createOrUpdateByFilters(
    data: ICreateServiceItemPriceDTO
  ): Promise<ServiceItemPrice> {
    const findIndex = this.serviceItemPrices.findIndex(
      (findserviceItemPrice) =>
        findserviceItemPrice.serviceItemId === data.serviceItemId &&
        findserviceItemPrice.priceTableId === data.priceTableId &&
        findserviceItemPrice.cityId === data.cityId &&
        findserviceItemPrice.stateId === data.stateId
    );

    if (findIndex < 0) {
      return this.create(data);
    }

    this.serviceItemPrices[findIndex] = Object.assign(this.serviceItemPrices[findIndex], data);

    return this.serviceItemPrices[findIndex];
  }

  public async findByServiceItemId(serviceItemId: number): Promise<ServiceItemPrice[] | null> {
    const serviceItemPrices = this.serviceItemPrices.filter(
      (serviceItemPrice) => serviceItemPrice.serviceItemId === serviceItemId
    );

    if (serviceItemPrices.length === 0) {
      return null;
    }

    return serviceItemPrices;
  }

  public async findByIdNav(idNav: string): Promise<ServiceItemPrice | null> {
    const serviceItemPrice = this.serviceItemPrices.find(
      (serviceItemPrice) => serviceItemPrice.idNav === idNav
    );

    if (!serviceItemPrice) {
      return null;
    }

    return serviceItemPrice;
  }

  public async update(
    serviceItemPriceId: string,
    data: IUpdateServiceItemPriceDTO
  ): Promise<ServiceItemPrice> {
    const findIndex = this.serviceItemPrices.findIndex((item) => item.idNav === serviceItemPriceId);

    if (findIndex < 0) return null;

    this.serviceItemPrices[findIndex] = Object.assign(this.serviceItemPrices[findIndex], data);

    return this.serviceItemPrices[findIndex];
  }

  public async findByFilters(
    serviceItemId: number,
    priceTableId: number,
    cityId: number
  ): Promise<ServiceItemPrice[]> {
    return this.serviceItemPrices.filter(
      (serviceItemPrice) =>
        serviceItemPrice.serviceItemId === serviceItemId &&
        serviceItemPrice.priceTableId === priceTableId &&
        serviceItemPrice.cityId === cityId
    );
  }

  public async deleteMany(priceTableId: number): Promise<void> {
    this.serviceItemPrices = this.serviceItemPrices.filter(
      (item) => item.priceTableId !== priceTableId
    );
  }
}
