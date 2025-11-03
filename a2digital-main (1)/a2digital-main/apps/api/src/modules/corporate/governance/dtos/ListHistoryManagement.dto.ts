import type { Document, HistoryGovernanceAdministrator, User } from 'database';

export type ListHistoryManagement = HistoryGovernanceAdministrator & {
  document?: Document;
  createdByUser?: User;
  editedByUser?: User;
};
