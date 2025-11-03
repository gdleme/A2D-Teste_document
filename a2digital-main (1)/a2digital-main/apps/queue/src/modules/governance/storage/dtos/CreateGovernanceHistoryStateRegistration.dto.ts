import type { StateRegistrationStatus } from 'database';

export interface ICreateGovernanceHistoryStateRegistrationDTO {
  version: number;
  operatedAt: Date;
  createdBy: number;
  taxRegime: string;
  companySize: string;
  governanceId: number;
  stateRegistration: string;
  registrationStatusAt: Date;
  mainEconomicActivity: string;
  stateRegistrationType: string;
  status: StateRegistrationStatus;
}
