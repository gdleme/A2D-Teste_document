import { Inject, Injectable } from '@nestjs/common';
import type { ICreateServiceItemCostDTO } from 'src/modules/services/dtos';
import type { ServiceItemCost } from 'src/modules/services/entities/ServiceItemCost';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IServiceItemCostRepository } from '../IServiceItemCost.repository';

@Injectable()
export class ServiceItemCostRepository implements IServiceItemCostRepository {
  constructor(
    @Inject(PrismaService)
    private prisma: PrismaService
  ) {}

  async create(data: ICreateServiceItemCostDTO): Promise<ServiceItemCost> {
    return this.prisma.serviceItemCost.create({
      data
    });
  }
}
