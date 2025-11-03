import type { CnpjStatus, Document, HistoryCnpjStatus, HistoryLegalName, User } from 'database';

export type ListHistoryLegalNameResponse = {
  legalNames: ListHistoryLegalName[];
  cnpjStatuses: ListHistoryCnpjStatus[];
};

export type ListHistoryCnpjStatus = HistoryCnpjStatus & {
  cnpjStatus: CnpjStatus;
};

export type ListHistoryLegalName = HistoryLegalName & {
  createdByUser: User;
  document: Document;
  editedByUser: User;
};
