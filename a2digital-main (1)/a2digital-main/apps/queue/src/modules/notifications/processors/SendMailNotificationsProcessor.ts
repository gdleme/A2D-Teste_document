import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { NotificationsService } from '../services/NotificationsService/implementations/NotificationsService';

@Processor('SendMailNotifications')
export class SendMailNotificationsProcessor extends WorkerHost {
  constructor(
    @Inject(NotificationsService)
    private readonly notificationsService: NotificationsService
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    this.notificationsService.sendUnsentNotifications();
  }
}
