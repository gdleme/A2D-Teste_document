import { useEffect } from 'react';
import { api } from './api';

import { useNotifications } from '@/hooks/useNotifications';
import type { Notification, User } from '@/schemas';
import { toast } from 'react-toastify';

export async function getNotifications(): Promise<Notification[]> {
  const response = await api.get('/notifications');

  return response.data;
}

export function getNotificationsStream(email: string, onData: (data: object) => void) {
  const baseURL = process.env.NEXT_PUBLIC_API_URL;
  const eventSource = new EventSource(`${baseURL}/notification/to/${email}`);

  eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data);
    onData(data);
  };
}

export const useNotificationsStream = (user: User) => {
  const {
    unreadNotificationsQuantity,
    setUnreadNotificationsQuantity,
    unreadNotifications,
    setUnreadNotifications
  } = useNotifications();

  const fetchAllNotificationsStream = async () => {
    try {
      if (user?.id) {
        getNotificationsStream(user.email, (notificationsData: object) => {
          setUnreadNotificationsQuantity((prevQuantity) => prevQuantity + 1);
          setUnreadNotifications((prevNotifications) => [...prevNotifications, notificationsData]);
        });
      }
    } catch {
      toast.error('Erro ao obter notificações');
    }
  };

  useEffect(() => {
    fetchAllNotificationsStream();
  }, [user?.id]);

  return {
    unreadNotificationsQuantity,
    setUnreadNotificationsQuantity,
    unreadNotifications,
    setUnreadNotifications
  };
};
