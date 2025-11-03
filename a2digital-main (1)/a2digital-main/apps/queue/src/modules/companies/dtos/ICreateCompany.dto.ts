export interface ICreateCompanyDTO {
  name: string;
  document: string;
  externalId: string;
  createdAt?: Date;
  updatedAt?: Date;
  netofficeIntegration?: boolean;
}
