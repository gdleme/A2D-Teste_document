import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import type { Queue } from 'bullmq';
import type { Notification } from 'database';
import { MailService } from 'mail';
import type { UpdateNotificationDTO } from 'src/modules/notifications/storage/dto';
import type { INotificationsRepository } from '../../../storage/repositories/interfaces/INotificationsRepository';
import type { INotificationsService } from '../interfaces/INotificationsService';

@Injectable()
export class NotificationsService implements INotificationsService {
  constructor(
    @Inject('INotificationsRepository')
    private readonly notificationsRepository: INotificationsRepository,
    @InjectQueue('SendMailNotification')
    private readonly sendMailNotificationsQueue: Queue,
    @Inject(MailService)
    private readonly mailService: MailService
  ) {}

  public async sendUnsentNotifications() {
    const unsentNoitifications = await this.notificationsRepository.findUnsentNotifications();
    unsentNoitifications.forEach(async (notification) => {
      await this.sendMailNotificationsQueue.add('SendMailNotification', notification);
    });
  }

  public async sendUnsentNotification(notification: Notification) {
    const emailObject = {
      text: notification.content.replace(/<[^>]*>?/gm, ''),
      html: notification.content,
      subject: notification.title,
      to: [
        {
          type: 'to',
          email: notification.destination
        }
      ]
    };

    await this.mailService.send(emailObject);
    await this.setNotificationAsSent(notification.id);
  }

  public async setNotificationAsSent(notificationId: number): Promise<Notification> {
    const notification: UpdateNotificationDTO = {
      id: notificationId,
      sent: true
    };

    return await this.notificationsRepository.updateNotification(notification);
  }
}