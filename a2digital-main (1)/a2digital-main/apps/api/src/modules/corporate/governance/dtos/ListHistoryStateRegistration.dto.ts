import type { Document, HistoryStateRegistration, User } from 'database';

export type ListHistoryStateRegistration = HistoryStateRegistration & {
  document: Document;
  createdByUser: User;
  editedByUser: User;
};
