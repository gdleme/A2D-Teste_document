import type { Notification } from 'database';
import type { ICreateNotificationDTO, UpdateNotificationDTO } from '../../dto';

export interface INotificationsRepository {
  create(data: ICreateNotificationDTO): Promise<Notification>;
  findById(notificationId: number): Promise<Notification | null>;
  updateNotification: (data: UpdateNotificationDTO) => Promise<Notification>;
  findUnsentNotifications: () => Promise<Notification[]>;
}
