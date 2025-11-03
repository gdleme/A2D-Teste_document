import type { Notification } from 'database';
import type { CreateNotificationDTO } from '../../dto';
import type { INotificationsRepository } from '../interfaces/INotificationsRepository';

export class FakeNotificationsRepository implements INotificationsRepository {
  constructor() {}

  private notifications: Notification[] = [];

  public async createNotification(data: CreateNotificationDTO): Promise<Notification> {
    const currentDate = new Date();

    const notification: Notification = {
      id: this.notifications.length + 1,
      idNav: (this.notifications.length + 1).toString(),
      title: data.title,
      content: data.content,
      destination: data.destination,
      sent: false,
      viewed: false,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    this.notifications.push(notification);

    return notification;
  }

  public async updateNotification(data: Partial<Notification>): Promise<Notification> {
    const findIndex = this.notifications.findIndex(
      (findNotification) => findNotification.id === data.id
    );

    if (findIndex < 0) return null;

    this.notifications[findIndex] = Object.assign(this.notifications[findIndex], data);

    return this.notifications[findIndex];
  }

  public async findNotificationByDestination(destination: string): Promise<Notification[]> {
    const notifications = this.notifications.filter(
      (notification) => notification.destination === destination
    );

    return notifications;
  }
}
