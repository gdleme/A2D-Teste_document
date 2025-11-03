import type { Notification } from 'database';
export interface INotificationsService {
  sendUnsentNotifications: () => Promise<void>;
  sendUnsentNotification: (notification: Notification) => Promise<void>;
  setNotificationAsSent: (notificationId: number) => Promise<Notification>;
}
