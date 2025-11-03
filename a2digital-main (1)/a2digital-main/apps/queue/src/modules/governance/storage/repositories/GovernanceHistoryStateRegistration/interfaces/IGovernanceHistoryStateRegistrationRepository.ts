import type { HistoryStateRegistration } from 'database';

import type { ICreateGovernanceHistoryStateRegistrationDTO } from '../../../dtos/CreateGovernanceHistoryStateRegistration.dto';

export const IGovernanceHistoryStateRegistrationRepositoryToken = Symbol(
  'IGovernanceHistoryStateRegistrationRepository'
);

export interface IGovernanceHistoryStateRegistrationRepository {
  create(
    createGovernanceHistoryStateRegistrationDTO: ICreateGovernanceHistoryStateRegistrationDTO
  ): Promise<HistoryStateRegistration>;
}
