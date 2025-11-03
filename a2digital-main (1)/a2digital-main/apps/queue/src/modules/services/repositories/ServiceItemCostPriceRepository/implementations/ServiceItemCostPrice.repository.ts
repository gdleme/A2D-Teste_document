import { Inject, Injectable } from '@nestjs/common';
import type { ICreateServiceItemCostPriceDTO } from 'src/modules/services/dtos';
import type { ServiceItemCostPrice } from 'src/modules/services/entities/ServiceItemCostPrice';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IServiceItemCostPriceRepository } from '../IServiceItemCostPrice.repository';

@Injectable()
export class ServiceItemCostPriceRepository implements IServiceItemCostPriceRepository {
  constructor(
    @Inject(PrismaService)
    private prisma: PrismaService
  ) {}

  async create(data: ICreateServiceItemCostPriceDTO): Promise<ServiceItemCostPrice> {
    return this.prisma.serviceItemCostPrice.create({
      data
    });
  }
}
