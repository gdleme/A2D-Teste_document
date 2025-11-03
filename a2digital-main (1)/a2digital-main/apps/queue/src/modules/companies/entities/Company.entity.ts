import type { Project } from 'src/modules/projects/entities/Project';

export interface Company {
  id: number;
  idNav: string;
  name: string;
  document: string;
  externalId: string;
  netofficeIntegration: boolean;
  projects?: Array<Partial<Project>>;
  createdAt: Date;
  updatedAt: Date;
}
