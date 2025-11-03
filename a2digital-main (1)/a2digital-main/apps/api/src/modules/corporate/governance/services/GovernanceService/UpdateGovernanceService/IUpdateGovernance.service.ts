import type { Governance } from 'database';

export const IUpdateGovernanceServiceToken = Symbol('IUpdateGovernanceService');

export interface IUpdateGovernanceService {
  execute(params: IUpdateGovernanceService.Params): Promise<IUpdateGovernanceService.Result>;
}

export namespace IUpdateGovernanceService {
  export type Params = {
    userId: string;
    isActive: boolean;
    governanceId: string;
    netOfficeClientId: string;
    notificationRecipients: string[];
    isActiveStateRegistration: boolean;
    isActiveMunicipalRegistration: boolean;
  };

  export type Result = Governance;
}
