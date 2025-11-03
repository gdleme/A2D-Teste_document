import type { Document, HistoryObjectPurpose, User } from 'database';

export type ListHistoryPurpose = HistoryObjectPurpose & {
  document: Document;
  createdByUser: User;
  editedByUser: User;
};
