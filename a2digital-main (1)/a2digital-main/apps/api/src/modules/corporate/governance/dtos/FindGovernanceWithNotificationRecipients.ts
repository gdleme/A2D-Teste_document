import type { Governance, GovernanceNotificationRecipient } from 'database';

export interface IFindGovernanceWithNotificationRecipients extends Governance {
  governanceNotificationRecipient: GovernanceNotificationRecipient[];
}
