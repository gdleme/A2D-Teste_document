import { Inject, Injectable } from '@nestjs/common';
import type { HistoryGovernanceAdministrator, Prisma } from 'database';
import { endOfDay, startOfDay } from 'date-fns';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateHistoryManagementDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryManagement } from '../../../dtos/ListHistoryManagement.dto';
import type { IUpdateHistoryManagementDTO } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryManagementsRepository } from '../historyManagement.repository.interface';

@Injectable()
export class HistoryManagementsRepository implements IHistoryManagementsRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async listByGovernanceId({
    governanceId,
    search,
    startAt,
    endAt,
    operatedAt,
    createdAt
  }: {
    governanceId: number;
    search?: string;
    startAt?: string;
    endAt?: string;
    operatedAt: ESortTypes;
    createdAt: ESortTypes;
  }): Promise<ListHistoryManagement[]> {
    const searchFilter: Prisma.HistoryGovernanceAdministratorWhereInput = search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: 'insensitive'
              }
            },
            {
              cnpj: {
                contains: search,
                mode: 'insensitive'
              }
            }
          ]
        }
      : {};

    const dateFilter: Prisma.HistoryGovernanceAdministratorWhereInput =
      startAt && endAt
        ? {
            OR: [
              {
                createdAt: {
                  gte: startOfDay(new Date(startAt)).toISOString()
                },
                leaveDate: {
                  lte: endOfDay(new Date(endAt)).toISOString()
                }
              },
              {
                createdAt: {
                  gte: startOfDay(new Date(startAt)).toISOString()
                },
                leaveDate: null
              }
            ]
          }
        : {};

    return this.prisma.historyGovernanceAdministrator.findMany({
      orderBy: [
        {
          leaveDate: 'desc'
        },
        {
          createdAt
        },
        {
          operatedAt
        }
      ],
      where: {
        governanceId: governanceId,
        ...searchFilter,
        ...dateFilter
      },
      include: {
        createdByUser: true,
        document: true,
        editedByUser: true
      }
    });
  }

  public async findById(id: string): Promise<HistoryGovernanceAdministrator | null> {
    return this.prisma.historyGovernanceAdministrator.findUnique({ where: { idNav: id } });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyGovernanceAdministrator.update({
      where: { id },
      data: { documentId }
    });
  }

  public async create({
    governanceId,
    profile,
    name,
    operatedAt,
    createdBy,
    cnpj,
    leaveDate,
    termStartDate,
    termEndDate,
    documentId
  }: ICreateHistoryManagementDTO): Promise<HistoryGovernanceAdministrator> {
    const document = documentId ? { connect: { id: documentId } } : undefined;

    return this.prisma.historyGovernanceAdministrator.create({
      data: {
        document,
        governance: {
          connect: {
            id: governanceId
          }
        },
        profile,
        name,
        cnpj,
        leaveDate,
        termStartDate,
        termEndDate,
        operatedAt,
        createdByUser: {
          connect: {
            id: createdBy
          }
        },
        version: 1,
        governanceAdministrator: {
          create: {
            name,
            operatedAt,
            profile,
            cnpj,
            governanceId,
            leaveDate,
            termEndDate,
            termStartDate
          }
        }
      }
    });
  }

  public async update({ id, ...data }: IUpdateHistoryManagementDTO): Promise<void> {
    await this.prisma.historyGovernanceAdministrator.update({
      where: {
        id
      },
      data: {
        cnpj: data.cnpj,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        },
        name: data.name,
        leaveDate: data.leaveDate,
        operatedAt: data.operatedAt,
        profile: data.profile,
        termEndDate: data.termEndDate,
        termStartDate: data.termStartDate,
        governanceAdministrator: {
          update: {
            name: data.name,
            cnpj: data.cnpj,
            profile: data.profile,
            leaveDate: data.leaveDate,
            termEndDate: data.leaveDate,
            termStartDate: data.termStartDate
          }
        }
      }
    });
  }
}
