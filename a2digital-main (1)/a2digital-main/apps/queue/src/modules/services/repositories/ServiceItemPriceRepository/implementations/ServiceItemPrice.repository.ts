import { Inject, Injectable } from '@nestjs/common';
import type { ICreateServiceItemPriceDTO } from 'src/modules/services/dtos';
import type { ServiceItemPrice } from 'src/modules/services/entities/ServiceItemPrice';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IServiceItemPriceRepository } from '../IServiceItemPrice.repository';

@Injectable()
export class ServiceItemPriceRepository implements IServiceItemPriceRepository {
  constructor(
    @Inject(PrismaService)
    private prisma: PrismaService
  ) {}

  async create(data: ICreateServiceItemPriceDTO): Promise<ServiceItemPrice> {
    return this.prisma.serviceItemPrice.create({
      data
    });
  }
}
