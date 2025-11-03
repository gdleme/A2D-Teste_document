import type { City, Country, Document, HistoryAddress, State, User } from 'database';

export type ListHistoryAddress = HistoryAddress & {
  createdByUser: User;
  document: Document;
  city: City & {
    state: State & {
      country: Country;
    };
  };
  editedByUser: User;
};
