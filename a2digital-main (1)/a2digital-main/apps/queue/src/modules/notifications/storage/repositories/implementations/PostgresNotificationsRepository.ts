import { Inject, Injectable } from '@nestjs/common';
import type { Notification } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateNotificationDTO } from '../../dto';
import type { INotificationsRepository } from '../interfaces/INotificationsRepository';

@Injectable()
export class PostgresNotificationsRepository implements INotificationsRepository {
  @Inject(PrismaService)
  private readonly prismaService: PrismaService;

  public async create(data: ICreateNotificationDTO): Promise<Notification> {
    return await this.prismaService.notification.create({
      data
    });
  }

  public async findById(notificationId: number): Promise<Notification | null> {
    return await this.prismaService.notification.findUnique({
      where: {
        id: notificationId
      }
    });
  }

  public async findUnsentNotifications(): Promise<Notification[]> {
    return await this.prismaService.notification.findMany({
      where: {
        sent: false
      }
    });
  }

  public async updateNotification(data: Partial<Notification>): Promise<Notification> {
    const updatedAt = new Date();
    data.updatedAt = updatedAt;
    return await this.prismaService.notification.update({
      where: {
        id: data.id
      },
      data
    });
  }
}
