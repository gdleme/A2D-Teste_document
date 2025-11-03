import { Inject, Injectable } from '@nestjs/common';
import type { HistoryAddress, Prisma } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateHistoryAddressDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryAddress } from '../../../dtos/ListHistoryAddress.dto';
import type { IUpdateHistoryAddressDTO } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryAddressesRepository } from '../historyAddress.repository.interface';

@Injectable()
export class HistoryAddressesRepository implements IHistoryAddressesRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async listByGovernanceId({
    governanceId,
    search,
    sortCreatedAt,
    sortOperatedAt
  }: {
    governanceId: number;
    search?: string;
    sortCreatedAt: ESortTypes;
    sortOperatedAt: ESortTypes;
  }): Promise<ListHistoryAddress[]> {
    const searchFilter: Prisma.HistoryAddressWhereInput = search
      ? {
          OR: [
            {
              address: {
                contains: search,
                mode: 'insensitive'
              }
            },
            {
              complement: {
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
              zipcode: {
                contains: search,
                mode: 'insensitive'
              }
            }
          ]
        }
      : {};

    return this.prisma.historyAddress.findMany({
      orderBy: [
        {
          createdAt: sortCreatedAt
        },
        {
          operatedAt: sortOperatedAt
        }
      ],
      where: {
        governanceId: governanceId,
        ...searchFilter
      },
      include: {
        createdByUser: true,
        document: true,
        editedByUser: true,
        city: {
          include: {
            state: {
              include: {
                country: true
              }
            }
          }
        }
      }
    });
  }

  public async findById(id: string): Promise<HistoryAddress | null> {
    return this.prisma.historyAddress.findUnique({ where: { idNav: id } });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyAddress.update({
      where: { id },
      data: { documentId }
    });
  }

  public async create({
    governanceId,
    createdAt,
    createdBy,
    operatedAt,
    address,
    complement,
    zipcode,
    cityId,
    documentId
  }: ICreateHistoryAddressDTO): Promise<HistoryAddress> {
    await this.prisma.governance.update({
      where: {
        id: governanceId
      },
      data: {
        address,
        cityId,
        zipcode,
        complement
      }
    });

    return this.prisma.historyAddress.create({
      data: {
        governanceId,
        createdAt,
        createdBy,
        operatedAt,
        address,
        zipcode,
        complement,
        documentId,
        cityId,
        version: 1
      }
    });
  }

  public async update({ id, ...data }: IUpdateHistoryAddressDTO) {
    await this.prisma.historyAddress.update({
      where: {
        id
      },
      data: {
        address: data.address,
        city: {
          connect: {
            id: data.cityId
          }
        },
        zipcode: data.zipCode,
        complement: data.complement,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        },
        operatedAt: data.operatedAt,
        version: data.version
      }
    });
  }
}
