import { Inject, Injectable } from '@nestjs/common';
import type { HistoryObjectPurpose, Prisma } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateHistoryPurposeDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryPurpose } from '../../../dtos/ListHistoryPurpose.dto';
import type { IUpdateHistoryPurposeDTO } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryPurposesRepository } from '../historyPurpose.repository.interface';

@Injectable()
export class HistoryPurposesRepository implements IHistoryPurposesRepository {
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
  }): Promise<ListHistoryPurpose[]> {
    const searchFilter: Prisma.HistoryObjectPurposeWhereInput = search
      ? {
          OR: [
            {
              objectPurpose: {
                contains: search,
                mode: 'insensitive'
              }
            }
          ]
        }
      : {};

    return this.prisma.historyObjectPurpose.findMany({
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

  public async findById(id: string): Promise<HistoryObjectPurpose | null> {
    return this.prisma.historyObjectPurpose.findUnique({ where: { idNav: id } });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyObjectPurpose.update({
      where: { id },
      data: { documentId }
    });
  }

  public async create({
    governanceId,
    objectPurpose,
    objectPurposeAt,
    createdAt,
    createdBy,
    operatedAt,
    documentId
  }: ICreateHistoryPurposeDTO): Promise<HistoryObjectPurpose> {
    await this.prisma.governance.update({
      where: {
        id: governanceId
      },
      data: {
        purpose: objectPurpose,
        purposeAt: operatedAt
      }
    });

    return this.prisma.historyObjectPurpose.create({
      data: {
        governanceId,
        objectPurpose,
        objectPurposeAt,
        createdAt,
        createdBy,
        operatedAt,
        documentId,
        version: 1
      }
    });
  }

  public async update({ id, ...data }: IUpdateHistoryPurposeDTO): Promise<void> {
    await this.prisma.historyObjectPurpose.update({
      where: {
        id
      },
      data: {
        objectPurpose: data.objectPurpose,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        },
        version: data.version,
        operatedAt: data.operatedAt
      }
    });
  }
}
