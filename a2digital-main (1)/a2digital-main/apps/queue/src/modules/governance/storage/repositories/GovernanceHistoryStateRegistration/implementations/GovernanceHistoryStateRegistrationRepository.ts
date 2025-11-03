import { Inject, Injectable } from '@nestjs/common';
import type { HistoryStateRegistration } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateGovernanceHistoryStateRegistrationDTO } from '../../../dtos/CreateGovernanceHistoryStateRegistration.dto';
import type { IGovernanceHistoryStateRegistrationRepository } from '../interfaces/IGovernanceHistoryStateRegistrationRepository';

@Injectable()
export class GovernanceHistoryStateRegistrationRepository
  implements IGovernanceHistoryStateRegistrationRepository
{
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  public async create(
    createGovernanceHistoryStateRegistrationDTO: ICreateGovernanceHistoryStateRegistrationDTO
  ): Promise<HistoryStateRegistration> {
    return this.prisma.historyStateRegistration.create({
      data: {
        status: createGovernanceHistoryStateRegistrationDTO.status,
        version: createGovernanceHistoryStateRegistrationDTO.version,
        taxRegime: createGovernanceHistoryStateRegistrationDTO.taxRegime,
        createdBy: createGovernanceHistoryStateRegistrationDTO.createdBy,
        operatedAt: createGovernanceHistoryStateRegistrationDTO.operatedAt,
        companySize: createGovernanceHistoryStateRegistrationDTO.companySize,
        governanceId: createGovernanceHistoryStateRegistrationDTO.governanceId,
        stateRegistration: createGovernanceHistoryStateRegistrationDTO.stateRegistration,
        registrationStatusAt: createGovernanceHistoryStateRegistrationDTO.registrationStatusAt,
        mainEconomicActivity: createGovernanceHistoryStateRegistrationDTO.mainEconomicActivity,
        stateRegistrationType: createGovernanceHistoryStateRegistrationDTO.stateRegistrationType
      }
    });
  }
}
