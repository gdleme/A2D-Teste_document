import { Exclude, Expose } from 'class-transformer';
import type { Notification } from 'database';

export class NotificationSerializer implements Notification {
  @Exclude()
  id: number;

  @Expose({ name: 'id' })
  idNav: string;

  title: string;
  content: string;

  @Exclude()
  destination: string;

  @Exclude()
  sent: boolean;

  viewed: boolean;

  @Expose({ name: 'created_at', toPlainOnly: true })
  createdAt: Date;

  @Expose({ name: 'updated_at', toPlainOnly: true })
  updatedAt: Date;

  constructor(partial: Partial<NotificationSerializer>) {
    Object.assign(this, partial);
  }
}
