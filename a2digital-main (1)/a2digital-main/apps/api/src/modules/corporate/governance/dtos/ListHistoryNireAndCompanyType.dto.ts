import type { CompanyType, Document, HistoryCompanyType, HistoryNire, User } from 'database';

export type ListHistoryNireAndCompanyType = {
  historyNire: ListHistoryNire[];
  historyCompanyType: ListHistoryCompanyType[];
};

export type ListHistoryNire = HistoryNire & {
  createdByUser: User;
  document: Document;
  editedByUser: User;
};

export type ListHistoryCompanyType = HistoryCompanyType & {
  companyType: CompanyType;
  editedByUser: User;
};
