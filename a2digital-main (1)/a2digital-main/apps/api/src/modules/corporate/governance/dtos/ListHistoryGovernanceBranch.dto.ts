import type { City, Country, Document, HistoryGovernanceBranch, State, User } from 'database';

export type ListHistoryGovernanceBranch = HistoryGovernanceBranch & {
  document?: Document;
  createdByUser?: User;
  city: City & {
    state: State & {
      country: Country;
    };
  };
  editedByUser?: User;
};
