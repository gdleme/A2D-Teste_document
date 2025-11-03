import { Inject, Injectable } from '@nestjs/common';
import type {
  ICreateCompanyPriceTableDTO,
  IUpdateCompanyPriceTableDTO
} from 'src/modules/priceTable/dtos';
import type { CompanyPriceTable } from 'src/modules/priceTable/entities/CompanyPriceTable.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICompanyPriceTableRepository } from '../ICompanyPriceTable.repository';

@Injectable()
export class CompanyPriceTableRepository implements ICompanyPriceTableRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  async create(data: ICreateCompanyPriceTableDTO): Promise<CompanyPriceTable> {
    return this.prisma.companyPriceTable.create({
      data
    });
  }

  async findByCompanyId(companyId: number): Promise<CompanyPriceTable | null> {
    const currentDate = new Date();

    const companyPriceTable = await this.prisma.companyPriceTable.findFirst({
      where: {
        companyId,
        createdAt: {
          lt: currentDate
        },
        expiredAt: {
          gte: currentDate
        }
      },
      include: {
        priceTable: true
      }
    });

    if (!companyPriceTable) {
      return null;
    }

    return companyPriceTable;
  }

  async findByPriceTableId(priceTableId: number): Promise<CompanyPriceTable[]> {
    const companyPriceTable = await this.prisma.companyPriceTable.findMany({
      where: {
        priceTableId
      }
    });

    return companyPriceTable;
  }

  async findByIdNav(companyPriceTableId: string): Promise<CompanyPriceTable | null> {
    const companyPriceTable = await this.prisma.companyPriceTable.findUnique({
      where: {
        idNav: companyPriceTableId
      }
    });

    if (!companyPriceTable) {
      return null;
    }

    return companyPriceTable;
  }

  async update(
    companyPriceTableId: string,
    data: IUpdateCompanyPriceTableDTO
  ): Promise<CompanyPriceTable> {
    return this.prisma.companyPriceTable.update({
      where: {
        idNav: companyPriceTableId
      },
      data
    });
  }

  async deleteMany(priceTableId: number): Promise<void> {
    await this.prisma.companyPriceTable.deleteMany({ where: { priceTableId: priceTableId } });
  }
}
