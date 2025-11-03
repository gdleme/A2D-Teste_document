import type { Notification } from 'database';
import type { CreateNotificationDTO, UpdateNotificationDTO } from '../../dto';

export interface INotificationsRepository {
  createNotification: (data: CreateNotificationDTO) => Promise<Notification>;
  updateNotification: (data: UpdateNotificationDTO) => Promise<Notification>;
  findNotificationByDestination: (destination: string) => Promise<Notification[]>;
}
