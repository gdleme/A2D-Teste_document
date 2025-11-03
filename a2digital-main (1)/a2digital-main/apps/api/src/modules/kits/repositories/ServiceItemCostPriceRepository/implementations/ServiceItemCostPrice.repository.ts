import { Inject, Injectable } from '@nestjs/common';
import type { ICreateServiceItemCostPriceDTO } from 'src/modules/kits/dtos';
import type { ServiceItemCostPrice } from 'src/modules/kits/entities/ServiceItemCostPrice';
import type { IUpdateServiceItemCostPriceDTO } from 'src/modules/priceTable/dtos';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IServiceItemCostPriceRepository } from '../IServiceItemCostPrice.repository';

@Injectable()
export class ServiceItemCostPriceRepository implements IServiceItemCostPriceRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  async create(data: ICreateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice> {
    return this.prisma.serviceItemCostPrice.create({
      data
    });
  }

  async createOrUpdateByFilters(
    data: ICreateServiceItemCostPriceDTO
  ): Promise<ServiceItemCostPrice> {
    const serviceItemCostPriceExists = await this.prisma.serviceItemCostPrice.findFirst({
      where: {
        serviceItemCostsId: data.serviceItemCostsId,
        priceTableId: data.priceTableId,
        cityId: data.cityId,
        stateId: data.stateId
      }
    });

    if (serviceItemCostPriceExists) {
      return this.prisma.serviceItemCostPrice.update({
        where: { id: serviceItemCostPriceExists.id },
        data
      });
    }

    return this.prisma.serviceItemCostPrice.create({ data });
  }

  async findByServiceItemCostId(
    serviceItemCostsId: number
  ): Promise<ServiceItemCostPrice[] | null> {
    const serviceItemCostPrice = await this.prisma.serviceItemCostPrice.findMany({
      where: {
        serviceItemCostsId
      }
    });

    if (serviceItemCostPrice.length === 0) {
      return null;
    }

    return serviceItemCostPrice;
  }

  async findByIdNav(serviceItemCostId: string): Promise<ServiceItemCostPrice | null> {
    const serviceItemCostPrice = await this.prisma.serviceItemCostPrice.findUnique({
      where: {
        idNav: serviceItemCostId
      }
    });

    if (!serviceItemCostPrice) {
      return null;
    }

    return serviceItemCostPrice;
  }

  async update(data: IUpdateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice> {
    return this.prisma.serviceItemCostPrice.update({
      where: {
        idNav: data.id
      },
      data: {
        price: data.price
      },
      include: {
        city: true,
        state: true
      }
    });
  }

  public async findByFilters(
    serviceItemCostsId: number,
    priceTableId: number,
    cityId: number
  ): Promise<ServiceItemCostPrice[]> {
    return this.prisma.serviceItemCostPrice.findMany({
      where: {
        serviceItemCostsId,
        priceTableId,
        cityId
      }
    });
  }

  async deleteMany(priceTableId: number): Promise<void> {
    await this.prisma.serviceItemCostPrice.deleteMany({ where: { priceTableId: priceTableId } });
  }
}
