import { Inject, Injectable } from '@nestjs/common';
import type { ICreateServiceItemPriceDTO, IUpdateServiceItemPriceDTO } from 'src/modules/kits/dtos';
import type { ServiceItemPrice } from 'src/modules/kits/entities/ServiceItemPrice';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IServiceItemPriceRepository } from '../IServiceItemPrice.repository';

@Injectable()
export class ServiceItemPriceRepository implements IServiceItemPriceRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  async create(data: ICreateServiceItemPriceDTO): Promise<ServiceItemPrice> {
    return this.prisma.serviceItemPrice.create({
      data
    });
  }

  async createOrUpdateByFilters(data: ICreateServiceItemPriceDTO): Promise<ServiceItemPrice> {
    const serviceItemPriceExists = await this.prisma.serviceItemPrice.findFirst({
      where: {
        serviceItemId: data.serviceItemId,
        priceTableId: data.priceTableId,
        cityId: data.cityId,
        stateId: data.stateId
      }
    });

    if (serviceItemPriceExists) {
      return this.prisma.serviceItemPrice.update({
        where: { id: serviceItemPriceExists.id },
        data
      });
    }

    return this.prisma.serviceItemPrice.create({ data });
  }

  async findByServiceItemId(serviceItemId: number): Promise<ServiceItemPrice[] | null> {
    const serviceItemPrice = await this.prisma.serviceItemPrice.findMany({
      where: {
        serviceItemId
      }
    });

    if (serviceItemPrice.length === 0) {
      return null;
    }

    return serviceItemPrice;
  }

  async findByIdNav(idNav: string): Promise<ServiceItemPrice | null> {
    const serviceItemPrice = await this.prisma.serviceItemPrice.findUnique({
      where: {
        idNav
      }
    });

    if (!serviceItemPrice) {
      return null;
    }

    return serviceItemPrice;
  }

  async update(
    serviceItemPriceId: string,
    data: IUpdateServiceItemPriceDTO
  ): Promise<ServiceItemPrice> {
    return this.prisma.serviceItemPrice.update({
      where: {
        idNav: serviceItemPriceId
      },
      data,
      include: {
        city: true,
        state: true
      }
    });
  }

  async findByFilters(
    serviceItemId: number,
    priceTableId: number,
    cityId: number
  ): Promise<ServiceItemPrice[]> {
    return this.prisma.serviceItemPrice.findMany({
      where: {
        serviceItemId,
        priceTableId,
        cityId
      }
    });
  }

  async deleteMany(priceTableId: number): Promise<void> {
    await this.prisma.serviceItemPrice.deleteMany({ where: { priceTableId: priceTableId } });
  }
}
