import type { Report as ReportModel, User } from 'database';

export interface Report extends ReportModel {
  editedByUser?: Partial<User>;
  createdByUser?: Partial<User>;
}
