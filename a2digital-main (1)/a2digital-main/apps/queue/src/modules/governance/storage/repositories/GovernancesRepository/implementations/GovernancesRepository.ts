import { Injectable } from '@nestjs/common';
import { StateRegistrationStatus } from 'database';
import type { Governance } from 'src/modules/governance/entities/Governance';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { IGovernancesRepository } from '../interfaces/IGovernancesRepository';

@Injectable()
export class GovernancesRepository implements IGovernancesRepository {
  private readonly repository: PrismaService;

  constructor() {
    this.repository = new PrismaService();
  }

  public async findAllWithStateRegistration(): Promise<Governance[]> {
    return this.repository.governance.findMany({
      where: {
        isActive: true,
        isActiveStateRegistration: true,
        historyStateRegistrations: {
          some: {
            status: {
              in: [
                StateRegistrationStatus.NONE,
                StateRegistrationStatus.CLOSED,
                StateRegistrationStatus.ACTIVE,
                StateRegistrationStatus.INACTIVE,
                StateRegistrationStatus.SUSPENDED,
                StateRegistrationStatus.DOWNLOADED
              ]
            }
          }
        }
      },
      include: {
        governanceNotificationRecipient: true,
        owner: { select: { idNav: true, name: true } },
        companyType: { select: { idNav: true, title: true } },
        historyStateRegistrations: { take: 1, orderBy: { createdAt: 'desc' } },
        city: {
          select: { idNav: true, name: true, state: { select: { idNav: true, name: true } } }
        }
      }
    });
  }
}
