import { randomUUID } from 'crypto';
import type { ICreateServiceItemCostPriceDTO } from 'src/modules/kits/dtos';
import type { ServiceItemCostPrice } from 'src/modules/kits/entities/ServiceItemCostPrice';
import type { IUpdateServiceItemCostPriceDTO } from 'src/modules/priceTable/dtos';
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

  public async createOrUpdateByFilters(
    data: ICreateServiceItemCostPriceDTO
  ): Promise<ServiceItemCostPrice> {
    const findIndex = this.serviceItemCostPrices.findIndex(
      (findserviceItemCostPrice) =>
        findserviceItemCostPrice.serviceItemCostsId === data.serviceItemCostsId &&
        findserviceItemCostPrice.priceTableId === data.priceTableId &&
        findserviceItemCostPrice.cityId === data.cityId &&
        findserviceItemCostPrice.stateId === data.stateId
    );

    if (findIndex < 0) {
      return this.create(data);
    }

    this.serviceItemCostPrices[findIndex] = Object.assign(
      this.serviceItemCostPrices[findIndex],
      data
    );

    return this.serviceItemCostPrices[findIndex];
  }

  public async findByServiceItemCostId(
    serviceItemCostsId: number
  ): Promise<ServiceItemCostPrice[] | null> {
    const serviceItemCostPrices = this.serviceItemCostPrices.filter(
      (serviceItemCostPrice) => serviceItemCostPrice.serviceItemCostsId === serviceItemCostsId
    );

    if (serviceItemCostPrices.length === 0) {
      return null;
    }

    return serviceItemCostPrices;
  }

  public async findByIdNav(serviceItemCostId: string): Promise<ServiceItemCostPrice> {
    const serviceItemCostPrice = this.serviceItemCostPrices.find(
      (serviceItemCostPrice) => serviceItemCostPrice.idNav === serviceItemCostId
    );

    if (!serviceItemCostPrice) {
      return null;
    }

    return serviceItemCostPrice;
  }

  public async update(data: IUpdateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice> {
    const findIndex = this.serviceItemCostPrices.findIndex((item) => item.idNav === data.id);

    if (findIndex < 0) return null;

    this.serviceItemCostPrices[findIndex] = Object.assign(
      this.serviceItemCostPrices[findIndex],
      data
    );

    return this.serviceItemCostPrices[findIndex];
  }

  public async findByFilters(
    serviceItemCostsId: number,
    priceTableId: number,
    cityId: number
  ): Promise<ServiceItemCostPrice[]> {
    return this.serviceItemCostPrices.filter(
      (serviceItemCostPrice) =>
        serviceItemCostPrice.serviceItemCostsId === serviceItemCostsId &&
        serviceItemCostPrice.priceTableId === priceTableId &&
        serviceItemCostPrice.cityId === cityId
    );
  }

  public async deleteMany(priceTableId: number): Promise<void> {
    this.serviceItemCostPrices = this.serviceItemCostPrices.filter(
      (item) => item.priceTableId !== priceTableId
    );
  }
}
