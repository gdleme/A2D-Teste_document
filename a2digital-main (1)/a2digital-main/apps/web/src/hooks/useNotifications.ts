import { NotificationsContext } from '@/contexts/NotificationsContext';
import type { NotificationsContextType } from '@/schemas';
import { useContext } from 'react';

export const useNotifications = (): NotificationsContextType => {
  const context = useContext(NotificationsContext);

  if (!context) {
    throw new Error('useNotifications must be used within a NotificationsProvider');
  }

  return context;
};
