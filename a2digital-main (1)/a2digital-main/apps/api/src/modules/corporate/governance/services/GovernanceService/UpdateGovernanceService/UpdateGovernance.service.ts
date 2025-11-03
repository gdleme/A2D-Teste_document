import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import type { ICompaniesRepository } from '../../../../../companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IUsersRepository } from '../../../../../users/repositories/UsersRepository/IUsers.repository';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IUpdateGovernanceService } from './IUpdateGovernance.service';

@Injectable()
export class UpdateGovernanceService implements IUpdateGovernanceService {
  constructor(
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,

    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,

    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository
  ) {}

  public async execute(params: IUpdateGovernanceService.Params): Promise<IUpdateGovernanceService.Result> {
    const { governanceId, userId, netOfficeClientId, notificationRecipients, isActive, isActiveStateRegistration } = params;

    const governance = await this.governancesRepository.findByIdWithNotificationRecipients(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    if (isActiveStateRegistration !== undefined) {
      return this.governancesRepository.update({
        id: governance.id,
        updatedBy: user.id,
        isActiveStateRegistration,
        isActiveStateRegistrationAt: isActiveStateRegistration ? null : new Date()
      });
    }

    if (params.isActiveMunicipalRegistration !== undefined) {
      return this.governancesRepository.update({
        id: governance.id,
        updatedBy: user.id,
        isActiveMunicipalRegistration: params.isActiveMunicipalRegistration,
        isActiveMunicipalRegistrationAt: params.isActiveMunicipalRegistration ? null : new Date()
      });
    }

    if (isActive !== undefined) {
      return this.governancesRepository.update({ isActive, id: governance.id, updatedBy: user.id });
    }

    const company = await this.companiesRepository.findByIdNav(netOfficeClientId);

    if (!company) {
      throw new NotFoundException(`NetOffice client with id = ${netOfficeClientId} not found`);
    }

    const existingRecipients = governance.governanceNotificationRecipient;

    const recipientsToRemove = existingRecipients.filter((recipient) => !notificationRecipients.includes(recipient.email));
    const recipientsToAdd = notificationRecipients.filter((email) => !existingRecipients.some((recipient) => recipient.email === email));

    return this.governancesRepository.update({
      id: governance.id,
      updatedBy: user.id,
      ownerId: company.id,
      isActive: governance.isActive,
      notificationRecipientsToAdd: isActive !== undefined ? [] : recipientsToAdd,
      notificationRecipientsToRemoveIds: isActive !== undefined ? [] : recipientsToRemove.map((recipient) => recipient.id)
    });
  }
}
