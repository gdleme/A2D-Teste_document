import type { Log } from 'database';
import type { Project } from 'src/modules/projects/entities/Project';
import type { User } from 'src/modules/users/entities/User.entity';

export interface Company {
  id: number;
  idNav: string;
  name: string;
  document: string;
  externalId: string;
  users?: User[];
  logs?: Log[];
  createdAt: Date;
  updatedAt: Date;
  netofficeIntegration: boolean;
  projects?: Array<Partial<Project>>;
  _count?: Record<string, unknown>;
}
