import { Inject, Injectable } from '@nestjs/common';
import { type Governance, type Prisma, Roles, UserTypes } from 'database';
import type {
  FindGovernanceResponse,
  IFindByIdWithChildGovernancesResponse
} from 'src/modules/corporate/governance/dtos/FindGovernance.dto';
import type {
  ListAllGovernanceWithHistoryStateRegistration,
  ListFilters,
  ListGovernanceResponse
} from 'src/modules/corporate/governance/dtos/ListFilters.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { CreateBranchGovernanceDTO } from '../../../dtos/CreateBranchGovernanceDTO';
import type { CreateGovernanceDTO } from '../../../dtos/CreateGovernance.dto';
import type { FindByIdWithChildGovernancesDTO } from '../../../dtos/FindByIdWithChildGovernancesDTO';
import type { IFindGovernanceWithHistories } from '../../../dtos/FindGovernanceWithHistories.dto';
import type { IFindGovernanceWithNotificationRecipients } from '../../../dtos/FindGovernanceWithNotificationRecipients';
import type { IListAllGovernanceWithHistoryStateRegistrationDTO } from '../../../dtos/ListAllGovernanceWithHistoryStateRegistration.dto';
import type { UpdateBranchGovernanceDTO } from '../../../dtos/UpdateBranchGovernanceDTO';
import type { UpdateGovernanceDTO } from '../../../dtos/UpdateGovernanceDTO';
import type { IGovernancesRepository } from '../governance.repository.interface';

@Injectable()
export class GovernancesRepository implements IGovernancesRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async list(filters: ListFilters): Promise<ListGovernanceResponse[]> {
    let childGovernances = undefined;
    const where: Record<string, any> = { AND: [] };
    const { cnpj = '', page = 0, per = 15, companyId = '' } = filters;
    const skip = per || page ? 0 : filters.per * (filters.page + 1);

    const cnpjStatus = { select: { title: true } };
    const owner = { select: { idNav: true, name: true } };
    const historyStateRegistrations: any = { take: 1, orderBy: { createdAt: 'desc' } };
    const historyMunicipalRegistrations: any = { take: 1, orderBy: { createdAt: 'desc' } };
    const city = {
      select: {
        idNav: true,
        name: true,
        state: {
          select: { idNav: true, name: true, country: { select: { idNav: true, name: true } } }
        }
      }
    };

    if (filters?.user.type === UserTypes.CUSTOMER) {
      const user = await this.prisma.user.findUniqueOrThrow({
        where: { idNav: filters.user.idNav },
        select: { id: true, companyId: true, role: true }
      });

      if (user.role === Roles.ADMIN) {
        where.AND.push({
          OR: [{ ownerId: user.companyId }, { userGovernances: { some: { userId: user.id } } }]
        });
        where.AND.push({ isActive: true });
      } else {
        where.AND.push({ userGovernances: { some: { userId: user.id } } });

        childGovernances = {
          include: {
            city,
            owner,
            cnpjStatus,
            historyMunicipalRegistrations,
            historyStateRegistrations
          },
          orderBy: { createdAt: 'desc' }
        };
      }
    } else if (companyId) {
      where.AND.push({ owner: { idNav: companyId } });
    }

    if (cnpj) {
      where.AND.push({ cnpj });
    }

    const hasCustomer = filters.user.type === UserTypes.CUSTOMER;

    return this.prisma.governance.findMany({
      where,
      skip: skip || 0,
      take: filters.per || 10,
      include: {
        owner,
        cnpjStatus,
        city: hasCustomer ? city : false,
        childGovernances: childGovernances,
        governanceParent: { select: { idNav: true, legalName: true, cnpj: true } },
        historyStateRegistrations: hasCustomer ? historyStateRegistrations : false,
        historyMunicipalRegistrations: hasCustomer ? historyMunicipalRegistrations : false
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  public async listAll(): Promise<ListGovernanceResponse[]> {
    return this.prisma.governance.findMany({
      include: {
        cnpjStatus: {
          select: {
            title: true
          }
        }
      }
    });
  }

  public async findByIdWithHistory(id: string): Promise<IFindGovernanceWithHistories> {
    return this.prisma.governance.findUnique({
      where: {
        idNav: id
      },
      include: {
        cnpjStatus: true,
        historyAddresses: {
          include: {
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
        },
        historyCnpjStatus: {
          include: {
            cnpjStatus: true
          }
        },
        historyCompanyTypes: true,
        historyGovernanceAdministrator: true,
        historyGovernanceBranches: {
          include: {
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
        },
        historyGovernanceCnaes: {
          include: {
            cnae: true
          }
        },
        historyGovernanceLicenses: {
          include: {
            license: true
          }
        },
        historyLegalNames: true,
        historyNires: true,
        historyObjectPurpose: true,
        historyShareCapitals: true,
        historyStateRegistrations: true
      }
    });
  }

  public async findById(
    id: string | number,
    includes?: Record<string, unknown>
  ): Promise<FindGovernanceResponse | null> {
    const idFilter = typeof id === 'string' ? { idNav: id } : { id };

    return this.prisma.governance.findFirst({
      where: idFilter,
      include: {
        cnpjStatus: true,
        companyType: true,
        owner: { select: { idNav: true, name: true } },
        city: { include: { state: { include: { country: true } } } },
        ...includes
      }
    }) as unknown as FindGovernanceResponse;
  }

  public async listGovernanceCnpj({
    userType,
    companyId
  }: {
    userType: UserTypes;
    companyId: number;
  }): Promise<{ idNav: string; cnpj: string }[]> {
    const companyFilter: Prisma.GovernanceWhereInput =
      userType === UserTypes.CUSTOMER
        ? {
            ownerId: companyId
          }
        : {};

    return this.prisma.governance.findMany({
      where: companyFilter,
      select: {
        idNav: true,
        cnpj: true
      }
    });
  }

  public async findByCNPJ(cnpj: string): Promise<Governance> {
    return this.prisma.governance.findFirst({ where: { cnpj } });
  }

  public async delete(id: string): Promise<void> {
    const governance = await this.prisma.governance.findFirst({ where: { idNav: id } });

    if (governance) {
      await this.prisma.governanceNotificationRecipient.deleteMany({
        where: { governanceId: governance.id }
      });
    }

    await this.prisma.governance.delete({ where: { idNav: id } });
  }

  public async create(data: CreateGovernanceDTO): Promise<Governance> {
    const CURRENT_DATE = new Date();

    const governance = await this.prisma.governance.create({
      data: {
        address: `${data.company.address.streetType} ${data.company.address.street}, ${data.company.address.number} - ${data.company.address.neighborhood}`,
        complement: data.company.address.complement,
        cnpj: data.company.ni,
        constitutionAt: new Date(data.company.incorporationDate),
        legalName: data.company.tradeName,
        registrationAt: new Date(data.company.registrationStatus.date),
        shareCapital: Number(data.company.authorizedCapital),
        zipcode: data.company.address.zipCode,
        governanceParent: data.governanceParentId
          ? { connect: { id: data.governanceParentId } }
          : {},
        owner: {
          connect: {
            id: data.companyId
          }
        },
        createdByUser: {
          connect: {
            id: data.createdBy
          }
        },
        updatedByUser: {
          connect: {
            id: data.createdBy
          }
        },
        city: {
          connectOrCreate: {
            create: {
              name: data.company.address.city.description,
              state: {
                connectOrCreate: {
                  create: {
                    name: data.company.address.state,
                    country: {
                      connectOrCreate: {
                        create: {
                          name: data.company.address.country.description
                        },
                        where: {
                          id: data.cityId ?? 0
                        }
                      }
                    }
                  },
                  where: {
                    id: data.stateId ?? 0
                  }
                }
              }
            },
            where: {
              id: data.countryId ?? 0
            }
          }
        },
        cnaes: {
          createMany: {
            data: data.cnaeIds.map((cnaeId) => ({
              cnaeId
            }))
          }
        },
        companyType: {
          connect: {
            id: data.companyTypeId
          }
        },
        cnpjStatus: {
          connect: {
            id: data.cnpjStatusId
          }
        },
        governanceAdministrators: {
          createMany: {
            data: data.administrators.map((administrator) => ({
              name: administrator.name,
              profile: administrator.profile,
              cnpj: administrator.cnpj,
              operatedAt: new Date()
            }))
          }
        },
        historyAddresses: {
          create: {
            address: `${data.company.address.streetType} ${data.company.address.street}, ${data.company.address.number} - ${data.company.address.neighborhood}`,
            operatedAt: CURRENT_DATE,
            version: 1,
            zipcode: data.company.address.zipCode,
            complement: data.company.address.complement,
            createdByUser: {
              connect: {
                id: data.createdBy
              }
            },
            city: {
              connect: {
                id: data.cityId
              }
            }
          }
        },
        historyCnpjStatus: {
          create: {
            operatedAt: CURRENT_DATE,
            version: 1,
            cnpjStatus: {
              connect: {
                id: data.cnpjStatusId
              }
            },
            createdByUser: {
              connect: {
                id: data.createdBy
              }
            }
          }
        },
        historyCompanyTypes: {
          create: {
            operatedAt: CURRENT_DATE,
            version: 1,
            createdByUser: {
              connect: {
                id: data.createdBy
              }
            },
            companyType: {
              connect: {
                id: data.companyTypeId
              }
            }
          }
        },
        historyGovernanceCnaes: {
          createMany: {
            data: data.cnaeIds.map((cnaeId) => ({
              operatedAt: CURRENT_DATE,
              version: 1,
              cnaeId,
              createdBy: data.createdBy
            }))
          }
        },
        historyLegalNames: {
          create: {
            legalName: data.company.tradeName,
            operatedAt: CURRENT_DATE,
            version: 1,
            createdByUser: {
              connect: {
                id: data.createdBy
              }
            }
          }
        },
        historyShareCapitals: {
          create: {
            amount: Number(data.company.authorizedCapital),
            operatedAt: CURRENT_DATE,
            shareCapitalType: Number(data.company.authorizedCapital) >= 0 ? 'POSITIVE' : 'NEGATIVE',
            version: 1,
            createdByUser: {
              connect: {
                id: data.createdBy
              }
            }
          }
        }
      },
      include: {
        governanceAdministrators: true
      }
    });

    await this.prisma.governanceNotificationRecipient.createMany({
      data: data.notificationRecipients.map((notificationRecipient) => ({
        email: notificationRecipient,
        governanceId: governance.id
      }))
    });

    await this.prisma.historyGovernanceAdministrator.createMany({
      data: governance.governanceAdministrators.map((administrator) => ({
        administratorId: administrator.id,
        createdBy: data.createdBy,
        governanceId: governance.id,
        name: administrator.name,
        operatedAt: CURRENT_DATE,
        profile: administrator.profile,
        version: 1
      }))
    });

    return governance;
  }

  public async update(updateGovernanceDTO: UpdateGovernanceDTO): Promise<Governance> {
    const data: Record<string, unknown> = {};

    const { notificationRecipientsToAdd, notificationRecipientsToRemoveIds } = updateGovernanceDTO;

    if (notificationRecipientsToRemoveIds?.length) {
      data.deleteMany = { id: { in: updateGovernanceDTO.notificationRecipientsToRemoveIds } };
    }

    if (notificationRecipientsToAdd?.length) {
      data.createMany = {
        data: notificationRecipientsToAdd.map((email) => ({ email })),
        skipDuplicates: true
      };
    }

    return this.prisma.governance.update({
      where: { id: updateGovernanceDTO.id },
      data: {
        ownerId: updateGovernanceDTO.ownerId,
        isActive: updateGovernanceDTO.isActive,
        updatedBy: updateGovernanceDTO.updatedBy,
        isActiveStateRegistration: updateGovernanceDTO.isActiveStateRegistration,
        isActiveStateRegistrationAt: updateGovernanceDTO.isActiveStateRegistrationAt,
        isActiveMunicipalRegistration: updateGovernanceDTO.isActiveMunicipalRegistration,
        isActiveMunicipalRegistrationAt: updateGovernanceDTO.isActiveMunicipalRegistrationAt,
        governanceNotificationRecipient: { ...data }
      }
    });
  }

  public async createBranch(
    createBranchGovernanceDTO: CreateBranchGovernanceDTO
  ): Promise<Governance> {
    return this.prisma.governance.create({
      data: {
        cnpj: createBranchGovernanceDTO.cnpj,
        nire: createBranchGovernanceDTO.nire,
        cityId: createBranchGovernanceDTO.cityId,
        ownerId: createBranchGovernanceDTO.ownerId,
        address: createBranchGovernanceDTO.address,
        zipcode: createBranchGovernanceDTO.zipCode,
        createdBy: createBranchGovernanceDTO.createdBy,
        legalName: createBranchGovernanceDTO.legalName,
        createdAt: createBranchGovernanceDTO.createdAt,
        complement: createBranchGovernanceDTO.complement,
        shareCapital: createBranchGovernanceDTO.shareCapital,
        cnpjStatusId: createBranchGovernanceDTO.cnpjStatusId,
        companyTypeId: createBranchGovernanceDTO.companyTypeId,
        constitutionAt: createBranchGovernanceDTO.constitutionAt,
        registrationAt: createBranchGovernanceDTO.registrationAt,
        governanceParentId: createBranchGovernanceDTO.governanceParentId,
        governanceAdministrators: {
          createMany: { data: createBranchGovernanceDTO.administrators }
        },
        cnaes: {
          createMany: { data: createBranchGovernanceDTO.cnaeIds.map((cnaeId) => ({ cnaeId })) }
        },
        historyCnpjStatus: {
          create: {
            version: 1,
            createdBy: createBranchGovernanceDTO.createdBy,
            operatedAt: createBranchGovernanceDTO.createdAt,
            cnpjStatusId: createBranchGovernanceDTO.cnpjStatusId
          }
        },
        historyNires: {
          create: {
            version: 1,
            nire: createBranchGovernanceDTO.nire,
            createdBy: createBranchGovernanceDTO.createdBy,
            operatedAt: createBranchGovernanceDTO.createdAt
          }
        },
        historyCompanyTypes: {
          create: {
            version: 1,
            createdBy: createBranchGovernanceDTO.createdBy,
            operatedAt: createBranchGovernanceDTO.createdAt,
            companyTypeId: createBranchGovernanceDTO.companyTypeId
          }
        },
        historyGovernanceCnaes: {
          createMany: {
            data: createBranchGovernanceDTO.cnaeIds.map((cnaeId) => ({
              cnaeId,
              version: 1,
              createdBy: createBranchGovernanceDTO.createdBy,
              operatedAt: createBranchGovernanceDTO.createdAt
            }))
          }
        },
        historyLegalNames: {
          create: {
            version: 1,
            createdBy: createBranchGovernanceDTO.createdBy,
            legalName: createBranchGovernanceDTO.legalName,
            operatedAt: createBranchGovernanceDTO.createdAt
          }
        },
        historyShareCapitals: {
          create: {
            version: 1,
            createdBy: createBranchGovernanceDTO.createdBy,
            operatedAt: createBranchGovernanceDTO.createdAt,
            amount: Number(createBranchGovernanceDTO.amount),
            shareCapitalType:
              Number(createBranchGovernanceDTO.shareCapitalType) >= 0 ? 'POSITIVE' : 'NEGATIVE'
          }
        },
        historyAddresses: {
          create: {
            version: 1,
            cityId: createBranchGovernanceDTO.cityId,
            address: createBranchGovernanceDTO.address,
            zipcode: createBranchGovernanceDTO.zipCode,
            createdBy: createBranchGovernanceDTO.createdBy,
            operatedAt: createBranchGovernanceDTO.createdAt,
            complement: createBranchGovernanceDTO.complement
          }
        }
      }
    });
  }

  public async findByIdWithChildGovernances(
    findByIdWithChildGovernancesDTO: FindByIdWithChildGovernancesDTO
  ): Promise<IFindByIdWithChildGovernancesResponse | null> {
    let where: Record<string, unknown> = {};

    if (findByIdWithChildGovernancesDTO.search) {
      where = {
        legalName: { mode: 'insensitive', contains: findByIdWithChildGovernancesDTO.search }
      };
    }

    return this.prisma.governance.findFirst({
      where: { idNav: findByIdWithChildGovernancesDTO.governanceId },
      include: {
        childGovernances: {
          where,
          include: {
            createdByUser: { select: { idNav: true, name: true } },
            updatedByUser: { select: { idNav: true, name: true } },
            city: { include: { state: { include: { country: true } } } }
          },
          orderBy: { createdAt: findByIdWithChildGovernancesDTO.createdAt }
        },
        historyGovernanceBranches: {
          include: {
            editedByUser: { select: { idNav: true, name: true } },
            createdByUser: { select: { idNav: true, name: true } },
            city: { include: { state: { include: { country: true } } } }
          },
          orderBy: { createdAt: findByIdWithChildGovernancesDTO.createdAt }
        }
      }
    });
  }

  public async findByIdWithNotificationRecipients(
    governanceId: string
  ): Promise<IFindGovernanceWithNotificationRecipients | null> {
    return this.prisma.governance.findFirst({
      where: { idNav: governanceId },
      include: { governanceNotificationRecipient: true }
    });
  }

  public async updateBranch(
    updateBranchGovernanceDTO: UpdateBranchGovernanceDTO
  ): Promise<Governance> {
    return this.prisma.governance.update({
      where: { id: updateBranchGovernanceDTO.id },
      data: updateBranchGovernanceDTO
    });
  }

  public async listAllWithHistoryStateRegistration(
    listAllGovernanceWithHistoryStateRegistrationDTO: IListAllGovernanceWithHistoryStateRegistrationDTO
  ): Promise<ListAllGovernanceWithHistoryStateRegistration[]> {
    const {
      status,
      companyId,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = listAllGovernanceWithHistoryStateRegistrationDTO;

    const where: Record<string, unknown> = {
      ...(status ? { historyStateRegistrations: { some: { status } } } : {}),
      ...(companyId ? { governance: { ownerId: companyId } } : {}),
      ...(search
        ? {
            OR: [
              { governance: { cnpj: { contains: search, mode: 'insensitive' } } },
              { governance: { legalName: { contains: search, mode: 'insensitive' } } },
              {
                historyStateRegistrations: {
                  some: { stateRegistration: { contains: search, mode: 'insensitive' } }
                }
              }
            ]
          }
        : {})
    };

    return this.prisma.governance.findMany({
      where,
      orderBy: { [sortBy]: sortOrder },
      include: {
        owner: true,
        historyStateRegistrations: { take: 1, orderBy: { createdAt: 'desc' } }
      }
    });
  }

  public async updateIsStateRegistration(
    id: number,
    isActiveStateRegistration: boolean,
    isActiveStateRegistrationAt?: Date
  ): Promise<Governance> {
    return this.prisma.governance.update({
      where: { id },
      data: { isActiveStateRegistration, isActiveStateRegistrationAt }
    });
  }

  public async findByOwnerId(ownerId: number): Promise<Governance[] | null> {
    return this.prisma.governance.findMany({
      where: { ownerId: ownerId, governanceParentId: null }
    });
  }
}
