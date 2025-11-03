import type { UserProjectRole } from 'database';
import type { User } from 'src/modules/users/entities/User.entity';
import type { Project } from './Project';

export interface UserProject {
  id: number;
  idNav: string;
  userId: number;
  projectId: number;
  user?: User;
  role: UserProjectRole;
  project?: Partial<Project>;
  expiredAt: Date | null;
  canGenerateReports: boolean;
  createdAt: Date;
  updatedAt: Date;
}
