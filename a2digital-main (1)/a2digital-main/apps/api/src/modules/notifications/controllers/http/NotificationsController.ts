import { ClassSerializerInterceptor, Controller, Get, Inject, Req, UseInterceptors } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import type { Request } from 'express';
import type { INotificationsService } from '../../services/NotificationsService/interfaces/INotificationsService';
import { NotificationSerializer } from '../serializers/NotificationSerializer';

@Controller('/notifications')
@UseInterceptors(ClassSerializerInterceptor)
export class NotificationsController {
  @Inject('INotificationsService')
  private readonly notificationsService: INotificationsService;

  @Get()
  public async findAll(@Req() req: Request): Promise<NotificationSerializer[]> {
    const { user } = req;
    const notifications = await this.notificationsService.findByDestination(user.email);

    return plainToInstance(NotificationSerializer, notifications);
  }
}
