import { Inject, Injectable } from '@nestjs/common';
import type { Cnae, HistoryGovernanceCnae, Prisma } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateHistoryCnaeDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryCnaes } from '../../../dtos/ListHistoryCnaes.dto';
import type { IUpdateHistoryCnaeDTO } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryCnaesRepository } from '../historyCnaes.repository.interface';

@Injectable()
export class HistoryCnaesRepository implements IHistoryCnaesRepository {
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
  }): Promise<ListHistoryCnaes[]> {
    const searchFilter: Prisma.HistoryGovernanceCnaeWhereInput = search
      ? {
          OR: [
            {
              cnae: {
                title: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            }
          ]
        }
      : {};

    return this.prisma.historyGovernanceCnae.findMany({
      orderBy: [
        {
          createdAt
        },
        {
          operatedAt
        }
      ],
      where: {
        governanceId,
        ...searchFilter
      },
      include: {
        cnae: true,
        createdByUser: true,
        document: true,
        editedByUser: true
      }
    });
  }

  public async findById(id: string): Promise<HistoryGovernanceCnae | null> {
    return this.prisma.historyGovernanceCnae.findUnique({ where: { idNav: id } });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyGovernanceCnae.update({
      where: { id },
      data: { documentId }
    });
  }

  public async create({
    governanceId,
    createdAt,
    createdBy,
    operatedAt,
    code,
    title,
    documentId
  }: ICreateHistoryCnaeDTO): Promise<HistoryGovernanceCnae & { cnae: Cnae }> {
    const document = documentId ? { connect: { id: documentId } } : undefined;

    return this.prisma.historyGovernanceCnae.create({
      data: {
        document,
        governance: {
          connect: {
            id: governanceId
          }
        },
        createdAt,
        createdByUser: {
          connect: {
            id: createdBy
          }
        },
        operatedAt,
        cnae: {
          create: {
            code,
            title
          }
        },
        version: 1
      },
      include: {
        cnae: true
      }
    });
  }

  public async update({ id, ...data }: IUpdateHistoryCnaeDTO) {
    await this.prisma.historyGovernanceCnae.update({
      where: {
        id
      },
      data: {
        cnae: {
          update: {
            code: data.code,
            title: data.title
          }
        },
        operatedAt: data.operatedAt,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        },
        version: data.version
      }
    });
  }
}
