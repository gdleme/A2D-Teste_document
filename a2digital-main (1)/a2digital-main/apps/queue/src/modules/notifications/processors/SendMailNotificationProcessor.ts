import { InjectQueue, Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { NotificationsService } from '../services/NotificationsService/implementations/NotificationsService';

@Processor('SendMailNotification')
export class SendMailNotificationProcessor extends WorkerHost {
  constructor(
    @Inject(NotificationsService)
    private readonly notificationsService: NotificationsService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    this.notificationsService.sendUnsentNotification(job.data);
  }
}
