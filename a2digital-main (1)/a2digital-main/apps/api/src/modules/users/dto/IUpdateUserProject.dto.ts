import type { UserProjectRole } from 'database';

export type IUpdateUserProjectDTO = {
  userId: number;
  projectId: number;
  role?: UserProjectRole;
  canGenerateReports?: boolean;
};
