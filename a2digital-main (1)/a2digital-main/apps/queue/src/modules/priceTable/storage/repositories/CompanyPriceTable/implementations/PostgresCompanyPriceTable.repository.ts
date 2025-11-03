import { Inject, Injectable } from '@nestjs/common';
import type { ICreateCompanyPriceTableDTO } from 'src/modules/priceTable/dtos';
import type { CompanyPriceTable } from 'src/modules/priceTable/entities/CompanyPriceTable';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICompanyPriceTableRepository } from '../interfaces/ICompanyPriceTable.repository';

@Injectable()
export class PostgresCompanyPriceTableRepository implements ICompanyPriceTableRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  async create(data: ICreateCompanyPriceTableDTO): Promise<CompanyPriceTable> {
    return this.prisma.companyPriceTable.create({
      data
    });
  }

  async findByExpiration(): Promise<CompanyPriceTable[]> {
    const currentDate = new Date();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);

    const companyPriceTable = await this.prisma.companyPriceTable.findMany({
      where: {
        expiredAt: {
          gte: currentDate,
          lte: futureDate
        }
      },
      include: {
        company: true
      }
    });

    return companyPriceTable;
  }
}
