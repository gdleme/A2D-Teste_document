import { Inject, Injectable } from '@nestjs/common';
import type { ICreateServiceItemCostDTO } from 'src/modules/kits/dtos';
import type { ServiceItemCost } from 'src/modules/kits/entities/ServiceItemCost';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IServiceItemCostRepository } from '../IServiceItemCost.repository';

@Injectable()
export class ServiceItemCostRepository implements IServiceItemCostRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  async create(data: ICreateServiceItemCostDTO): Promise<ServiceItemCost> {
    return this.prisma.serviceItemCost.create({
      data
    });
  }

  async findOrCreateByServiceItemAndTitle(
    data: ICreateServiceItemCostDTO
  ): Promise<ServiceItemCost> {
    const serviceItemExists = await this.prisma.serviceItemCost.findFirst({
      where: {
        serviceItemId: data.serviceItemId,
        title: data.title
      }
    });

    if (serviceItemExists) {
      return serviceItemExists;
    }

    return this.prisma.serviceItemCost.create({ data });
  }

  async findByServiceItemId(serviceItemId: number): Promise<ServiceItemCost[] | null> {
    const serviceItemPrice = await this.prisma.serviceItemCost.findMany({
      where: {
        serviceItemId
      }
    });

    if (serviceItemPrice.length === 0) {
      return null;
    }

    return serviceItemPrice;
  }
}
