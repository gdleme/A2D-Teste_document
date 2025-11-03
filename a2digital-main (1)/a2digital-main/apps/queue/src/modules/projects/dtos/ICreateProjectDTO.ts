import type { EProjectStatus } from '../enums/projectStatus.enum';

export interface ICreateProjectDTO {
  externalId: string;
  title: string;
  pending: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  squadId?: number;
  estimatedAt?: Date;
  companyId?: number;
  status: EProjectStatus;
  paymentMethodId?: number;
  comercialTicketNumber?: string;
}
