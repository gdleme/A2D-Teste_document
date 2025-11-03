import { Inject, Injectable } from '@nestjs/common';
import type { HistoryShareCapital, Prisma } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateHistoryShareCapitalDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryShareCapital } from '../../../dtos/ListHistoryShareCapital.dto';
import type { IUpdateHistoryShareCapitalDTO } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryShareCapitalsRepository } from '../historyShareCapital.repository.interface';

@Injectable()
export class HistoryShareCapitalsRepository implements IHistoryShareCapitalsRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async listByGovernanceId({
    governanceId,
    search,
    operatedAt,
    createdAt
  }: {
    governanceId: number;
    search?: string;
    operatedAt: ESortTypes;
    createdAt: ESortTypes;
  }): Promise<ListHistoryShareCapital[]> {
    const searchFilter: Prisma.HistoryShareCapitalWhereInput = search
      ? {
          OR: [
            {
              stock: {
                equals: Number(search)
              }
            },
            {
              amount: {
                equals: Number(search)
              }
            },
            {
              holdedStock: Number(search)
            }
          ]
        }
      : {};

    return this.prisma.historyShareCapital.findMany({
      orderBy: [
        {
          createdAt
        },
        {
          operatedAt
        }
      ],
      where: {
        governanceId: governanceId,
        ...searchFilter
      },
      include: {
        createdByUser: true,
        document: true,
        editedByUser: true
      }
    });
  }

  public async findById(id: string): Promise<HistoryShareCapital | null> {
    return this.prisma.historyShareCapital.findUnique({ where: { idNav: id } });
  }

  public async create({
    governanceId,
    createdAt,
    createdBy,
    operatedAt,
    type,
    value,
    stock,
    holdedStock,
    documentId
  }: ICreateHistoryShareCapitalDTO): Promise<HistoryShareCapital> {
    await this.prisma.governance.update({
      where: {
        id: governanceId
      },
      data: {
        stocks: stock,
        holdedStock,
        shareCapital: value
      }
    });

    return this.prisma.historyShareCapital.create({
      data: {
        documentId,
        governanceId,
        shareCapitalType: type,
        amount: value,
        stock,
        holdedStock,
        createdAt,
        version: 1,
        createdBy,
        operatedAt
      }
    });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyShareCapital.update({
      where: { id },
      data: { documentId }
    });
  }

  public async update({ id, ...data }: IUpdateHistoryShareCapitalDTO) {
    await this.prisma.historyShareCapital.update({
      where: {
        id
      },
      data: {
        shareCapitalType: data.type,
        amount: data.amount,
        holdedStock: data.holdedStock,
        version: data.version,
        operatedAt: data.operatedAt,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        },
        stock: data.stock,
        governance: {
          update: {
            stocks: data.stock,
            holdedStock: data.holdedStock
          }
        }
      }
    });
  }
}
