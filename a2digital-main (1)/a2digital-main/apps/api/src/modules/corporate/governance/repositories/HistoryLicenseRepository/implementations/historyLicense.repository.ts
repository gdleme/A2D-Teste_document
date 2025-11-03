import { Inject, Injectable } from '@nestjs/common';
import type { HistoryGovernanceLicense, License, Prisma } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { ICreateHistoryLicenseDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryLicense } from '../../../dtos/ListHistoryLicense.dto';
import type { IUpdateHistoryLicenseDTO } from '../../../dtos/UpdateHistories.dto';
import type { IHistoryLicensesRepository } from '../historyLicense.repository.interface';

@Injectable()
export class HistoryLicensesRepository implements IHistoryLicensesRepository {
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
  }): Promise<ListHistoryLicense[]> {
    const searchFilter: Prisma.HistoryGovernanceLicenseWhereInput = search
      ? {
          OR: [
            {
              license: {
                title: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            }
          ]
        }
      : {};

    return this.prisma.historyGovernanceLicense.findMany({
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
        editedByUser: true,
        createdByUser: true,
        documents: { include: { document: true } },
        license: { include: { institution: true } }
      }
    });
  }

  public async findById(id: string): Promise<HistoryGovernanceLicense | null> {
    return this.prisma.historyGovernanceLicense.findUnique({ where: { idNav: id } });
  }

  public async updateDocument(_id: number, _documentId: number): Promise<void> {}

  public async create(
    createHistoryLicenseDTO: ICreateHistoryLicenseDTO
  ): Promise<HistoryGovernanceLicense & { license: License }> {
    const {
      createdAt,
      createdBy,
      expiredAt,
      governanceId,
      licenseId,
      operatedAt,
      documentIds,
      status
    } = createHistoryLicenseDTO;
    const governanceLicense = await this.prisma.governanceLicense.findFirst({
      where: { licenseId }
    });

    await this.prisma.governanceLicense.upsert({
      where: {
        id: governanceLicense?.id ?? 0
      },
      create: {
        license: {
          connect: {
            id: licenseId
          }
        },
        expiredAt,
        issuedAt: expiredAt,
        governance: {
          connect: {
            id: governanceId
          }
        }
      },
      update: {
        license: {
          connect: {
            id: licenseId
          }
        }
      }
    });

    const documents = documentIds.length
      ? { create: documentIds.map((documentId) => ({ documentId })) }
      : undefined;

    return this.prisma.historyGovernanceLicense.create({
      data: {
        documents,
        governance: { connect: { id: governanceId } },
        createdAt,
        operatedAt,
        expiredAt,
        version: 1,
        status,
        issuedAt: new Date(),
        license: { connect: { id: licenseId } },
        createdByUser: { connect: { id: createdBy } }
      },
      include: { license: true }
    });
  }

  public async update({ id, ...data }: IUpdateHistoryLicenseDTO) {
    const documents = data.documentIds.length
      ? { create: data.documentIds.map((documentId) => ({ documentId })) }
      : undefined;

    await this.prisma.historyGovernanceLicense.update({
      where: {
        id
      },
      data: {
        documents,
        version: data.version,
        editedBy: data.editedBy,
        expiredAt: data.expiredAt,
        operatedAt: data.operatedAt,
        licenseId: data.licenseId
      }
    });
  }

  public async listByCompanyId(filters: { companyId: number; search?: string }): Promise<
    HistoryGovernanceLicense[]
  > {
    const where: Record<string, unknown> = {
      governance: { ownerId: filters.companyId, isActive: true }
    };

    if (filters?.search) {
      where.license = { title: { mode: 'insensitive', contains: filters.search } };
    }

    return this.prisma.historyGovernanceLicense.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        documents: { include: { document: true } },
        license: { include: { institution: true } },
        governance: {
          select: {
            idNav: true,
            cnpj: true,
            legalName: true,
            governanceParent: { select: { idNav: true, legalName: true, cnpj: true } },
            city: {
              select: { idNav: true, name: true, state: { select: { idNav: true, name: true } } }
            }
          }
        }
      }
    });
  }
}
