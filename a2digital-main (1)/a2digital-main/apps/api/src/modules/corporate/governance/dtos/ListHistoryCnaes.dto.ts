import type { Cnae, Document, HistoryGovernanceCnae, User } from 'database';

export type ListHistoryCnaes = HistoryGovernanceCnae & {
  document: Document;
  createdByUser: User;
  cnae: Cnae;
  editedByUser: User;
};
