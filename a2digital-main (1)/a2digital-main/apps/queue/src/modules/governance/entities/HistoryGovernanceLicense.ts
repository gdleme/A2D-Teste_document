import type { Company, Governance, GovernanceNotificationRecipient, License } from 'database';

export interface HistoryGovernanceLicense {
  id: number;
  idNav: string;
  governanceId: number;
  governance?: Partial<
    Governance & { owner: Partial<Company> } & {
      governanceNotificationRecipient: GovernanceNotificationRecipient[];
    }
  >;
  licenseId: number;
  license?: Partial<License>;
  issuedAt: Date;
  operatedAt: Date;
  expiredAt: Date;
  createdBy: number;
  editedAt: Date;
  editedBy: number;
  createdAt: Date;
  updatedAt: Date;
}
