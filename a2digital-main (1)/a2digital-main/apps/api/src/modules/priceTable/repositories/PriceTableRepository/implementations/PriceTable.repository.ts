import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from 'database';
import type {
  ICreatePriceTableDTO,
  IListPriceTableFiltersRepositoryDTO,
  IUpdatePriceTableDTO
} from 'src/modules/priceTable/dtos';
import type { PriceTable } from 'src/modules/priceTable/entities/PriceTable.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IPriceTableRepository } from '../IPriceTable.repository';

@Injectable()
export class PriceTableRepository implements IPriceTableRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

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

  async findByIdNavWithServiceItemAndPrices(priceTableId: string): Promise<PriceTable | null> {
    return this.prisma.priceTable.findUnique({
      where: {
        idNav: priceTableId
      },
      include: {
        serviceItemPrices: {
          include: {
            serviceItem: {
              include: {}
            },
            city: true,
            state: true
          }
        },
        serviceItemCostPrices: {
          include: {
            serviceItemCost: true,
            city: true,
            state: true
          }
        },
        companyPriceTables: true
      }
    });
  }

  async findAll(filters: IListPriceTableFiltersRepositoryDTO): Promise<{
    totalCount: number;
    data: PriceTable[];
  }> {
    const skip = filters.per * (filters.page - 1);

    const createdAtFilter = filters.createdAt
      ? {
          createdAt: {
            gte: filters.createdAt
          }
        }
      : {};

    const titleFilter = filters.title
      ? {
          title: { contains: filters.title }
        }
      : {};

    const companyPriceTablesExistFilter = {
      companyPriceTables: {
        some: {}
      }
    };

    if (filters.expiredAt) {
      companyPriceTablesExistFilter.companyPriceTables.some = {
        ...companyPriceTablesExistFilter.companyPriceTables.some,
        expiredAt: {
          lt: filters.expiredAt
        }
      };
    }

    if (filters.document) {
      companyPriceTablesExistFilter.companyPriceTables.some = {
        ...companyPriceTablesExistFilter.companyPriceTables.some,
        company: {
          document: filters.document
        }
      };
    }

    const companyPriceTablesFilter =
      filters.expiredAt || filters.document ? companyPriceTablesExistFilter : {};

    const query: Prisma.PriceTableFindManyArgs = {
      skip,
      take: filters.per,
      orderBy: {
        createdAt: 'desc'
      },
      where: {
        ...titleFilter,
        ...createdAtFilter,
        ...companyPriceTablesFilter
      },
      include: {
        companyPriceTables: {
          select: {
            idNav: true,
            expiredAt: true
          }
        }
      }
    };

    const [priceTable, count] = await this.prisma.$transaction([
      this.prisma.priceTable.findMany(query),
      this.prisma.priceTable.count({ where: query.where })
    ]);

    return {
      totalCount: count,
      data: priceTable
    };
  }

  async findOrCreateByTitle(title: string): Promise<PriceTable> {
    const priceTable = await this.prisma.priceTable.findFirst({
      where: {
        title: { contains: title, mode: 'insensitive' }
      }
    });

    if (!priceTable) {
      return this.prisma.priceTable.create({ data: { title } });
    }

    return priceTable;
  }

  async findById(priceTableId: number): Promise<PriceTable | null> {
    return this.prisma.priceTable.findUnique({
      where: {
        id: priceTableId
      }
    });
  }

  async findByTitle(title: string): Promise<PriceTable | null> {
    return this.prisma.priceTable.findFirst({
      where: {
        title: { contains: title, mode: 'insensitive' }
      }
    });
  }

  async update(id: string, data: IUpdatePriceTableDTO): Promise<PriceTable> {
    return this.prisma.priceTable.update({
      where: {
        idNav: id
      },
      data
    });
  }

  async delete(priceTableId: number): Promise<void> {
    await this.prisma.priceTable.delete({ where: { id: priceTableId } });
  }
}
