import type { EProjectStatus } from 'src/modules/projects/enums/ProjectStatus.enum';

export interface ICreateProjectDTO {
  externalId: string;
  title: string;
  estimatedAt?: Date;
  pending: boolean;
  status: EProjectStatus;
  companyId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
