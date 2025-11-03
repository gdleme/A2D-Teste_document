import { Inject, Injectable } from '@nestjs/common';
import type { ServiceItem } from 'database';
import type { ICreateServiceItemDTO } from 'src/modules/kits/dtos/ICreateServiceItem.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class ServiceItemRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  async createServiceItem(data: ICreateServiceItemDTO): Promise<ServiceItem> {
    return this.prisma.serviceItem.create({
      data
    });
  }

  async findByExternalId(externalId: string): Promise<ServiceItem | null> {
    const serviceItemExists = await this.prisma.serviceItem.findFirst({
      where: {
        externalId
      },
      include: {
        serviceItemPrices: true,
        serviceItemCosts: {
          include: { serviceItemCostPrices: true }
        }
      }
    });

    if (!serviceItemExists) {
      return null;
    }

    return serviceItemExists;
  }

  async findOrCreateByExternalId(data: ICreateServiceItemDTO): Promise<ServiceItem> {
    const serviceItemExists = await this.prisma.serviceItem.findFirst({
      where: {
        externalId: data.externalId
      }
    });

    if (serviceItemExists) {
      return serviceItemExists;
    }

    return this.prisma.serviceItem.create({ data });
  }

  async findByServiceId(serviceId: number): Promise<ServiceItem[]> {
    return this.prisma.serviceItem.findMany({
      where: {
        id: serviceId
      }
    });
  }
}
