import { Inject, Injectable } from '@nestjs/common';
import type { HistoryGovernanceBranch, Prisma } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { ICreateHistoryBranchDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryGovernanceBranch } from '../../../dtos/ListHistoryGovernanceBranch.dto';
import type { IUpdateHistoryBranch } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryGovernanceBranchesRepository } from '../historyGovernanceBranches.repository.interface';

@Injectable()
export class HistoryGovernanceBranchesRepository implements IHistoryGovernanceBranchesRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async listByGovernanceId({
    governanceId,
    search,
    constitutionAt,
    createdAt
  }: {
    governanceId: number;
    search?: string;
    constitutionAt: ESortTypes;
    createdAt: ESortTypes;
  }): Promise<ListHistoryGovernanceBranch[]> {
    const searchFilter: Prisma.HistoryGovernanceBranchWhereInput = search
      ? {
          OR: [
            {
              cnpj: {
                contains: search
              }
            },
            {
              zipcode: {
                contains: search
              }
            },
            {
              address: {
                contains: search,
                mode: 'insensitive'
              }
            },
            {
              city: {
                name: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            },
            {
              city: {
                state: {
                  name: {
                    contains: search,
                    mode: 'insensitive'
                  }
                }
              }
            },
            {
              city: {
                state: {
                  country: {
                    name: {
                      contains: search,
                      mode: 'insensitive'
                    }
                  }
                }
              }
            },
            {
              purpose: {
                contains: search,
                mode: 'insensitive'
              }
            }
          ]
        }
      : {};

    return this.prisma.historyGovernanceBranch.findMany({
      orderBy: [
        {
          createdAt
        },
        {
          constitutionAt
        }
      ],
      where: {
        governanceId,
        ...searchFilter
      },
      include: {
        city: {
          include: {
            state: {
              include: {
                country: true
              }
            }
          }
        },
        createdByUser: true,
        document: true,
        editedByUser: true
      }
    });
  }

  public async findById(id: string): Promise<HistoryGovernanceBranch | null> {
    return this.prisma.historyGovernanceBranch.findUnique({ where: { idNav: id } });
  }

  public async findByCNPJ(cnpj: string): Promise<HistoryGovernanceBranch | null> {
    return this.prisma.historyGovernanceBranch.findFirst({ where: { cnpj } });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyGovernanceBranch.update({
      where: { id },
      data: { documentId }
    });
  }
  public async create({
    governanceId,
    cnpj,
    nire,
    createdAt,
    createdBy,
    address,
    complement,
    cityId,
    zipcode,
    activities,
    registrationAt,
    constitutionAt,
    documentId
  }: ICreateHistoryBranchDTO): Promise<HistoryGovernanceBranch> {
    const document = documentId ? { connect: { id: documentId } } : undefined;

    return this.prisma.historyGovernanceBranch.create({
      data: {
        governance: {
          connect: {
            id: governanceId
          }
        },
        city: {
          connect: {
            id: cityId
          }
        },
        createdByUser: {
          connect: {
            id: createdBy
          }
        },
        governanceBranch: {
          create: {
            address,
            cnpj,
            constitutionAt,
            purpose: activities,
            registrationAt,
            zipcode,
            cityId,
            governanceId,
            nire
          }
        },
        cnpj,
        nire,
        purpose: activities,
        constitutionAt,
        registrationAt,
        address,
        zipcode,
        complement,
        version: 1,
        createdAt,
        document
      }
    });
  }

  public async update({ id, ...data }: IUpdateHistoryBranch) {
    await this.prisma.historyGovernanceBranch.update({
      where: {
        id
      },
      data: {
        nire: data.nire,
        cnpj: data.cnpj,
        address: data.address,
        city: {
          connect: {
            id: data.cityId
          }
        },
        zipcode: data.zipCode,
        purpose: data.purpose,
        constitutionAt: data.constitutionAt,
        registrationAt: data.registrationAt,
        complement: data.complement,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        },
        governanceBranch: {
          update: {
            address: data.address,
            city: {
              connect: {
                id: data.cityId
              }
            },
            constitutionAt: data.constitutionAt,
            registrationAt: data.registrationAt,
            nire: data.nire,
            cnpj: data.cnpj,
            purpose: data.purpose,
            zipcode: data.zipCode
          }
        },
        version: data.version
      }
    });
  }
}
