/* eslint-disable camelcase */
import { getNotifications } from '@/services/notificationService';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    async function fetchNotifications() {
      try {
        const notificationsData = await getNotifications();
        setNotifications(
          notificationsData.map((item) => ({
            id: item.id,
            title: item.title,
            content: item.content.replace(/(<([^>]+)>)/gi, ''),
            created_at: item.created_at,
            updated_at: item.updated_at
          }))
        );
      } catch {
        toast.error('Erro ao obter notificações');
      }
    }

    fetchNotifications();
  }, []);

  return {
    notifications
  };
};
