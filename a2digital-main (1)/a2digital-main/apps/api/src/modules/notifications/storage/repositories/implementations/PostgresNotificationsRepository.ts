import { Inject, Injectable } from '@nestjs/common';
import type { Notification } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { CreateNotificationDTO } from '../../dto';
import type { INotificationsRepository } from '../interfaces/INotificationsRepository';

@Injectable()
export class PostgresNotificationsRepository implements INotificationsRepository {
  @Inject(PrismaService)
  private readonly prismaService: PrismaService;

  public async createNotification(data: CreateNotificationDTO): Promise<Notification> {
    return this.prismaService.notification.create({
      data
    });
  }

  public async findNotificationByDestination(destination: string): Promise<Notification[]> {
    return this.prismaService.notification.findMany({
      where: {
        destination: destination,
        viewed: false
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  public async updateNotification(data: Partial<Notification>): Promise<Notification> {
    const updatedAt = new Date();

    return this.prismaService.notification.update({
      where: {
        id: data.id
      },
      data: {
        ...updatedAt
      }
    });
  }
}
