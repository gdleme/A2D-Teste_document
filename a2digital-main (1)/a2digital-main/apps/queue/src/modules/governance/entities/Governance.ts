import type {
  City,
  Company,
  CompanyType,
  GovernanceNotificationRecipient,
  HistoryStateRegistration,
  Governance as IGovernance,
  State
} from 'database';

export interface Governance extends IGovernance {
  owner?: Partial<Company>;
  companyType?: Partial<CompanyType>;
  city?: Partial<City & { state?: Partial<State> }>;
  historyStateRegistrations?: HistoryStateRegistration[];
  governanceNotificationRecipient?: Partial<GovernanceNotificationRecipient>[];
}
