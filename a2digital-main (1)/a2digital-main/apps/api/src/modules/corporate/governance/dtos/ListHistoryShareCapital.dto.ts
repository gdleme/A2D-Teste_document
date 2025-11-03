import type { Document, HistoryShareCapital, User } from 'database';

export type ListHistoryShareCapital = HistoryShareCapital & {
  document: Document;
  createdByUser: User;
  editedByUser: User;
};
