import type { Document, HistoryMunicipalRegistration, User } from 'database';

export interface IListHistoryMunicipalRegistrationResponse extends HistoryMunicipalRegistration {
  createdByUser: User;
  editedByUser?: User;
  document?: Document;
}
