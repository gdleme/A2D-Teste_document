import type { NotificationsContextType } from '@/schemas';
import type React from 'react';
import { createContext, useState } from 'react';

export const NotificationsContext = createContext<NotificationsContextType | undefined>({
  unreadNotificationsQuantity: 0,
  unreadNotifications: [],
  setUnreadNotificationsQuantity: () => {},
  setUnreadNotifications: () => {}
});

export const NotificationsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [unreadNotificationsQuantity, setUnreadNotificationsQuantity] = useState<number>(0);
  const [unreadNotifications, setUnreadNotifications] = useState([]);

  const value: NotificationsContextType = {
    unreadNotificationsQuantity,
    unreadNotifications,
    setUnreadNotificationsQuantity,
    setUnreadNotifications
  };

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
};
