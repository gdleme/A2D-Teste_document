import type { Queue } from 'bullmq';
import type { Notification } from 'database';
import type { ICreateNotificationDTO } from 'src/modules/notifications/storage/dto';
import type { INotificationsRepository } from 'src/modules/notifications/storage/repositories';
import { FakeNotificationsRepository } from 'src/modules/notifications/storage/repositories/fakes/FakeNotifications.repository';
import { NotificationsService } from '../implementations/NotificationsService';
import type { INotificationsService } from '../interfaces/INotificationsService';

describe('NotificationsService', () => {
  let notificationUnsentData: Notification;
  let notificationSentData: Notification;

  let notificationsRepository: INotificationsRepository;
  const mockSendMailNotificationQueue = {
    add: jest.fn()
  };
  const mockMailService = {
    send: jest.fn()
  };

  let notificationsService: INotificationsService;

  beforeEach(async () => {
    notificationsRepository = new FakeNotificationsRepository();

    notificationsService = new NotificationsService(
      notificationsRepository,
      mockSendMailNotificationQueue as unknown as Queue,
      mockMailService
    );

    const notificationUnsentToCreate: ICreateNotificationDTO = {
      title: 'any_notification_title',
      content: 'any_notification_content',
      destination: 'any_destination@email.com'
    };

    const notificationSentToCreate: ICreateNotificationDTO = {
      title: 'another_notification_title',
      content: 'another_notification_content',
      destination: 'another_destination@email.com',
      sent: true
    };

    notificationUnsentData = await notificationsRepository.create(notificationUnsentToCreate);
    notificationSentData = await notificationsRepository.create(notificationSentToCreate);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('sendUnsentNotifications', () => {
    it('should send unsent notifications', async () => {
      await notificationsService.sendUnsentNotifications();

      expect(mockSendMailNotificationQueue.add).toHaveBeenCalledTimes(1);
      expect(mockSendMailNotificationQueue.add).toHaveBeenCalledWith(
        'SendMailNotification',
        notificationUnsentData
      );
      expect(mockSendMailNotificationQueue.add).not.toHaveBeenCalledWith(
        'SendMailNotification',
        notificationSentData
      );
    });
  });

  describe('sendUnsentNotification', () => {
    it('should send unsent notification and update it to sent', async () => {
      const notificationsServiceSpy = jest
        .spyOn(notificationsService, 'setNotificationAsSent')
        .mockResolvedValue({ ...notificationUnsentData, sent: true });

      await notificationsService.sendUnsentNotification(notificationUnsentData);

      expect(mockMailService.send).toHaveBeenCalledTimes(1);
      expect(mockMailService.send).toHaveBeenCalledWith({
        text: notificationUnsentData.content,
        html: notificationUnsentData.content,
        subject: notificationUnsentData.title,
        to: [
          {
            type: 'to',
            email: notificationUnsentData.destination
          }
        ]
      });
      expect(notificationsServiceSpy).toHaveBeenCalledWith(notificationUnsentData.id);
    });
  });

  describe('setNotificationAsSent', () => {
    it('should update notification it to sent', async () => {
      const updateNotificationSpy = jest.spyOn(notificationsRepository, 'updateNotification');

      await notificationsService.setNotificationAsSent(notificationUnsentData.id);

      expect(updateNotificationSpy).toHaveBeenCalledTimes(1);
      expect(updateNotificationSpy).toHaveBeenCalledWith({
        id: notificationUnsentData.id,
        sent: true
      });

      const notification = await notificationsRepository.findById(notificationUnsentData.id);

      expect(notification.sent).toBe(true);
    });
  });
});
