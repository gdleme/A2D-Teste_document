import { Inject, Injectable } from '@nestjs/common';
import type { ICreateOrderDTO } from 'src/modules/orders/dtos';
import type { Order } from 'src/modules/orders/entities';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IOrdersRepository } from '../IOrders.repository';

@Injectable()
export class OrdersRepository implements IOrdersRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  async findAllByNetofficeIntegrationFalse(): Promise<Order[]> {
    return this.prisma.order.findMany({
      where: {
        netofficeIntegration: false
      }
    });
  }

  async findByIdNav(id: string): Promise<Order> {
    return this.prisma.order.findUnique({
      where: {
        idNav: id
      }
    });
  }

  async updateNetOfficeIntegration(id: string): Promise<Order> {
    return this.prisma.order.update({
      where: {
        idNav: id
      },
      data: {
        netofficeIntegration: true
      }
    });
  }

  async create(data: ICreateOrderDTO): Promise<Order> {
    return this.prisma.order.create({
      data
    });
  }
}
