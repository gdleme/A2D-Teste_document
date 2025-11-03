import { randomUUID } from 'crypto';
import type { Notification } from 'database';
import type { ICreateNotificationDTO, UpdateNotificationDTO } from '../../dto';
import type { INotificationsRepository } from '../interfaces/INotificationsRepository';

export class FakeNotificationsRepository implements INotificationsRepository {
  private notifications: Notification[] = [];

  public async create(data: ICreateNotificationDTO): Promise<Notification> {
    const currentDate = new Date();

    const notification: Notification = {
      id: this.notifications.length + 1,
      idNav: randomUUID(),
      title: data.title,
      content: data.content,
      destination: data.destination,
      sent: data.sent ? data.sent : false,
      viewed: false,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    this.notifications.push(notification);

    return notification;
  }

  public async findUnsentNotifications(): Promise<Notification[]> {
    return this.notifications.filter((notification) => notification.sent === false);
  }

  public async findById(notificationId: number): Promise<Notification | null> {
    return this.notifications.find((notification) => notification.id === notificationId) || null;
  }

  public async updateNotification(data: UpdateNotificationDTO): Promise<Notification> {
    const findIndex = this.notifications.findIndex((notification) => notification.id === data.id);

    if (findIndex < 0) {
      return null;
    }

    this.notifications[findIndex] = {
      ...this.notifications[findIndex],
      sent: data.sent
    };

    return this.notifications[findIndex];
  }
}
