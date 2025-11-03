import { Injectable } from '@nestjs/common';
import type { PriceTable } from 'database';
import type { ICreatePriceTableDTO } from 'src/modules/priceTable/dtos';
import type { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IPriceTableRepository } from '../IPriceTable.repository';

@Injectable()
export class PriceTableRepository implements IPriceTableRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: ICreatePriceTableDTO): Promise<PriceTable> {
    return this.prisma.priceTable.create({
      data
    });
  }

  async findByIdNav(priceTableId: string): Promise<PriceTable | null> {
    return this.prisma.priceTable.findUnique({
      where: {
        idNav: priceTableId
      }
    });
  }
}
