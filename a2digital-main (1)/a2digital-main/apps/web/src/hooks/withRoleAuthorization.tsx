import { notFound } from 'next/navigation';

import type { User } from '@/schemas';
import { api } from '@/services/api';

export function withRoleAuthorization<T>(
  WrappedComponent: React.ComponentType<{ user: User } & T>,
  role: 'A2' | 'CUSTOMER'
) {
  return async function RoleAuthorization(props: T) {
    try {
      const response = await api.get<User>('/users/me');

      if (response.data.type !== role) {
        throw new Error('NOT_AUTHORIZED');
      }

      return <WrappedComponent user={response.data} {...props} />;
    } catch (err) {
      if (err.message === 'NOT_AUTHORIZED') {
        return notFound();
      }

      return <WrappedComponent user={null} {...props} />;
    }
  };
}
