export interface ICreateHistoryMunicipalRegistrationDTO {
  municipalRegistration: string;
  status: string;
  contact: string;
  version: number;
  counterData: string;
  governanceId: number;
  documentId?: number;
  editedBy?: number;
  editedAt?: Date;
  createdBy: number;
  createdAt?: Date;
  updatedAt?: Date;
}
