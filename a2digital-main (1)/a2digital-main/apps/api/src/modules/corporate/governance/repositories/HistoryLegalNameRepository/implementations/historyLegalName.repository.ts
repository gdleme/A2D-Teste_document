import { Inject, Injectable } from '@nestjs/common';
import type { CnpjStatus, HistoryCnpjStatus, HistoryLegalName, Prisma } from 'database';
import type { ListHistoryLegalNameResponse } from 'src/modules/corporate/governance/dtos/ListHistoryLegalName.dto';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateHistoryLegalNameDTO } from '../../../dtos/CreateHistories';
import type { IUpdateCnpjStatusDTO, IUpdateLegalNameDTO } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryLegalNamesRepository } from '../historyLegalName.repository.interface';

@Injectable()
export class HistoryLegalNamesRepository implements IHistoryLegalNamesRepository {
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
  }): Promise<ListHistoryLegalNameResponse> {
    const searchFilterLegalName: Prisma.HistoryLegalNameWhereInput = search
      ? {
          OR: [
            {
              legalName: {
                contains: search,
                mode: 'insensitive'
              }
            }
          ]
        }
      : {};

    const cnpjStatuses = await this.prisma.historyCnpjStatus.findMany({
      orderBy: [
        {
          createdAt
        },
        {
          operatedAt
        }
      ],
      where: {
        governance: {
          id: governanceId
        }
      },
      include: {
        cnpjStatus: true
      }
    });

    const legalNames = await this.prisma.historyLegalName.findMany({
      orderBy: [
        {
          createdAt
        },
        {
          operatedAt
        }
      ],
      where: {
        governance: {
          id: governanceId
        },
        ...searchFilterLegalName
      },
      include: {
        createdByUser: true,
        document: true,
        editedByUser: true
      }
    });

    return {
      legalNames,
      cnpjStatuses
    };
  }

  public async findLegalNameById(id: string): Promise<HistoryLegalName | null> {
    return this.prisma.historyLegalName.findUnique({ where: { idNav: id } });
  }

  public async findCnpjStatusById(id: string): Promise<HistoryCnpjStatus | null> {
    return this.prisma.historyCnpjStatus.findUnique({ where: { idNav: id } });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyLegalName.update({
      where: { id },
      data: { documentId }
    });
  }

  public async create({
    governanceId,
    createdAt,
    legalName,
    createdBy,
    operatedAt,
    cnpjStatus,
    documentId
  }: ICreateHistoryLegalNameDTO): Promise<{
    historyLegalName: HistoryLegalName;
    historyCnpjStatus: HistoryCnpjStatus & { cnpjStatus: CnpjStatus };
  }> {
    const cnpjStatusFound = await this.prisma.cnpjStatus.findFirst({
      where: {
        governances: {
          some: {
            id: governanceId
          }
        }
      }
    });

    const cnpjStatusUpdated = await this.prisma.cnpjStatus.update({
      where: {
        id: cnpjStatusFound.id
      },
      data: {
        title: cnpjStatus
      }
    });

    await this.prisma.governance.update({
      where: {
        id: governanceId
      },
      data: {
        legalName
      }
    });

    const historyCnpjStatus = await this.prisma.historyCnpjStatus.create({
      data: {
        operatedAt,
        version: 1,
        cnpjStatus: {
          connect: {
            id: cnpjStatusUpdated.id
          }
        },
        governance: {
          connect: {
            id: governanceId
          }
        },
        createdByUser: {
          connect: {
            id: createdBy
          }
        }
      },
      include: {
        cnpjStatus: true
      }
    });

    const historyLegalName = await this.prisma.historyLegalName.create({
      data: {
        governanceId,
        createdAt,
        createdBy,
        operatedAt,
        legalName,
        version: 1,
        documentId
      }
    });

    return {
      historyLegalName,
      historyCnpjStatus
    };
  }

  public async updateLegalName({ id, ...data }: IUpdateLegalNameDTO) {
    await this.prisma.historyLegalName.update({
      where: {
        id
      },
      data: {
        legalName: data.legalName,
        operatedAt: data.operatedAt,
        version: data.version,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        },
        governance: {
          update: {
            legalName: data.legalName
          }
        }
      }
    });
  }

  public async updateCnpjStatus({ id, ...data }: IUpdateCnpjStatusDTO): Promise<void> {
    await this.prisma.historyCnpjStatus.update({
      where: {
        id: id
      },
      data: {
        cnpjStatus: {
          connect: {
            id: data.cnpjStatusId
          }
        },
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
