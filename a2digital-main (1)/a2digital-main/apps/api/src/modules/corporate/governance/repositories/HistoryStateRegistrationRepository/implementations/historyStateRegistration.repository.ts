import { Inject, Injectable } from '@nestjs/common';
import type { HistoryStateRegistration, Prisma } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { ICreateHistoryStateRegistrationDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryStateRegistration } from '../../../dtos/ListHistoryStateRegistration.dto';
import type { IUpdateStateRegistrationDTO } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryStateRegistrationsRepository } from '../historyStateRegistration.repository.interface';

@Injectable()
export class HistoryStateRegistrationsRepository implements IHistoryStateRegistrationsRepository {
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
  }): Promise<ListHistoryStateRegistration[]> {
    const searchFilter: Prisma.HistoryStateRegistrationWhereInput = search
      ? {
          OR: [
            {
              stateRegistration: {
                contains: search,
                mode: 'insensitive'
              }
            }
          ]
        }
      : {};

    return this.prisma.historyStateRegistration.findMany({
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
        ...searchFilter
      },
      include: {
        createdByUser: true,
        document: true,
        editedByUser: true
      }
    });
  }

  public async findById(id: string): Promise<HistoryStateRegistration | null> {
    return this.prisma.historyStateRegistration.findUnique({ where: { idNav: id } });
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    await this.prisma.historyStateRegistration.update({
      where: { id },
      data: { documentId }
    });
  }

  public async create(data: ICreateHistoryStateRegistrationDTO): Promise<HistoryStateRegistration> {
    await this.prisma.governance.update({
      where: { id: data.governanceId },
      data: { stateRegistration: data.stateRegistration }
    });

    return this.prisma.historyStateRegistration.create({
      data: {
        status: data.status,
        createdBy: data.createdBy,
        taxRegime: data.taxRegime,
        operatedAt: data.operatedAt,
        companySize: data.companySize,
        governanceId: data.governanceId,
        stateRegistration: data.stateRegistration,
        version: data?.version ? data.version : 1,
        mainEconomicActivity: data.mainEconomicActivity,
        registrationStatusAt: data.registrationStatusAt,
        stateRegistrationType: data.stateRegistrationType
      }
    });
  }

  public async update({ id, ...data }: IUpdateStateRegistrationDTO) {
    await this.prisma.historyStateRegistration.update({
      where: {
        id
      },
      data: {
        stateRegistration: data.stateRegistration,
        status: data.status,
        operatedAt: data.operatedAt,
        version: data.version,
        editedByUser: {
          connect: {
            id: data.editedBy
          }
        },
        governance: {
          update: {
            stateRegistration: data.stateRegistration
          }
        }
      }
    });
  }

  public async findByGovernanceIdAndStateRegistration(
    governanceId: number,
    stateRegistration: string
  ): Promise<HistoryStateRegistration | null> {
    return this.prisma.historyStateRegistration.findFirst({
      where: { governanceId, stateRegistration }
    });
  }
}
