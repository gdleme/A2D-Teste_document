import type { User } from '@/schemas';

type Permissions = 'A2' | 'CUSTOMER' | 'ADMIN' | 'MANAGER' | 'COWORKER' | 'OWNER' | 'VISITOR';

export const hasPermission = (
  user: User,
  permissions: Permissions[] | null
): { type: boolean; role: boolean } => {
  if (!permissions) return { type: true, role: true };

  return {
    type: permissions.includes(user?.type),
    role: permissions.includes(user?.role)
  };
};
