import { Inject, Injectable } from '@nestjs/common';
import type { CompanyType, HistoryCompanyType, HistoryNire, Prisma } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { ICreateHistoryNireAndCompanyTypeDTO } from '../../../dtos/CreateHistories';
import type { CreateHistoryNireDTO } from '../../../dtos/CreateHistoryNireDTO';
import type { ListHistoryNireAndCompanyType } from '../../../dtos/ListHistoryNireAndCompanyType.dto';
import type {
  IUpdateHistoryCompanyType,
  IUpdateHistoryNire
} from '../../../dtos/UpdateHistories.dto';
import type { IHistoryNireAndCompanyTypesRepository } from '../historyNireAndCompanyType.repository.interface';

@Injectable()
export class HistoryNireAndCompanyTypesRepository implements IHistoryNireAndCompanyTypesRepository {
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
  }): Promise<ListHistoryNireAndCompanyType> {
    const searchNireFilter: Prisma.HistoryNireWhereInput = search
      ? {
          OR: [
            {
              nire: {
                contains: search,
                mode: 'insensitive'
              }
            },
            {
              governance: {
                historyCompanyTypes: {
                  some: {
                    companyType: {
                      title: {
                        contains: search,
                        mode: 'insensitive'
                      }
                    }
                  }
                }
              }
            }
          ]
        }
      : {};

    const searchCompanyTypeFilter: Prisma.HistoryCompanyTypeWhereInput = search
      ? {
          OR: [
            {
              companyType: {
                title: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            },
            {
              governance: {
                historyNires: {
                  some: {
                    nire: {
                      contains: search
                    }
                  }
                }
              }
            }
          ]
        }
      : {};

    const historyCompanyType = await this.prisma.historyCompanyType.findMany({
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
        ...searchCompanyTypeFilter
      },
      include: {
        companyType: true,
        editedByUser: true
      }
    });

    const historyNire = await this.prisma.historyNire.findMany({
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
        ...searchNireFilter
      },
      include: {
        createdByUser: true,
        document: true,
        editedByUser: true
      }
    });

    return {
      historyCompanyType,
      historyNire
    };
  }

  public async findById(id: string): Promise<HistoryNire | null> {
    return this.prisma.historyNire.findUnique({ where: { idNav: id } });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyNire.update({
      where: { id },
      data: { documentId }
    });
  }

  public async create({
    governanceId,
    createdAt,
    createdBy,
    operatedAt,
    companyType,
    nire,
    documentId
  }: ICreateHistoryNireAndCompanyTypeDTO): Promise<{
    historyNire: HistoryNire;
    historyCompanyType: HistoryCompanyType & { companyType: CompanyType };
  }> {
    await this.prisma.governance.update({
      where: {
        id: governanceId
      },
      data: {
        nire
      }
    });

    const document = documentId ? { connect: { id: documentId } } : undefined;

    const historyNire = await this.prisma.historyNire.create({
      data: {
        nire,
        document,
        createdAt,
        createdByUser: {
          connect: {
            id: createdBy
          }
        },
        governance: {
          connect: {
            id: governanceId
          }
        },
        operatedAt,
        version: 1
      }
    });

    const historyCompanyType = await this.prisma.historyCompanyType.create({
      data: {
        createdAt,
        operatedAt,
        version: 1,
        createdByUser: {
          connect: {
            id: createdBy
          }
        },
        governance: {
          connect: {
            id: governanceId
          }
        },
        companyType: {
          create: {
            title: companyType,
            governances: {
              connect: {
                id: governanceId
              }
            }
          }
        }
      },
      include: {
        companyType: true
      }
    });

    return {
      historyNire,
      historyCompanyType
    };
  }

  public async updateNire({ id, ...data }: IUpdateHistoryNire): Promise<void> {
    await this.prisma.historyNire.update({
      where: {
        id
      },
      data: {
        version: data.version,
        nire: data.nire,
        operatedAt: data.operatedAt,
        editedBy: data.editedBy
      }
    });
  }

  public async updateCompanyType({ id, ...data }: IUpdateHistoryCompanyType): Promise<void> {
    await this.prisma.historyCompanyType.update({
      where: {
        id
      },
      data: {
        companyType: {
          update: {
            title: data.companyType
          }
        },
        operatedAt: data.operatedAt,
        version: data.version,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        }
      }
    });
  }

  public async findByNire(nire: string): Promise<HistoryNire | null> {
    return this.prisma.historyNire.findFirst({
      where: {
        nire
      }
    });
  }

  public async findByCompanyTypeId(companyTypeId: string): Promise<HistoryCompanyType | null> {
    return this.prisma.historyCompanyType.findFirst({
      where: {
        idNav: companyTypeId
      }
    });
  }

  public async createNire(createHistoryNireDTO: CreateHistoryNireDTO): Promise<HistoryNire> {
    await this.prisma.governance.update({
      data: { nire: createHistoryNireDTO.nire },
      where: { id: createHistoryNireDTO.governanceId }
    });

    return this.prisma.historyNire.create({
      data: {
        version: 1,
        nire: createHistoryNireDTO.nire,
        createdBy: createHistoryNireDTO.createdBy,
        documentId: createHistoryNireDTO.documentId,
        operatedAt: createHistoryNireDTO.operatedAt,
        governanceId: createHistoryNireDTO.governanceId
      }
    });
  }
}
