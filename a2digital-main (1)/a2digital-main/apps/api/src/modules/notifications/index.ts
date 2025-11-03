import { Module } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MailModule } from 'mail';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { ProjectModule } from '../projects/project.module';
import { TaskRepository } from '../tasks/repositories/TasksRepository/implementations/TaskRepository';
import { TaskModule } from '../tasks/task.module';
import { UsersRepository } from '../users/repositories/UsersRepository/implementations/Users.repository';
import { UserModule } from '../users/user.module';
import { NotificationsController } from './controllers/http/NotificationsController';
import { NotificationsController as NotificationsRedisController } from './controllers/redis/NotificationsController';
import { NotificationsController as NotificationsSseController } from './controllers/sse/NotificationsController';
import { NotificationsService } from './services/NotificationsService/implementations/NotificationsService';
import { PostgresNotificationsRepository } from './storage/repositories/implementations/PostgresNotificationsRepository';

@Module({
  controllers: [NotificationsController, NotificationsRedisController, NotificationsSseController],
  providers: [
    {
      provide: 'INotificationsService',
      useClass: NotificationsService
    },
    {
      provide: 'INotificationsRepository',
      useClass: PostgresNotificationsRepository
    },
    {
      provide: 'IUsersRepository',
      useClass: UsersRepository
    },
    {
      provide: 'ITaskRepository',
      useClass: TaskRepository
    },
    PrismaService,
    EventEmitter2
  ],
  imports: [
    ClientsModule.register([
      {
        name: 'NOTIFICATIONS_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST,
          port: Number.parseInt(process.env.REDIS_PORT),
          username: process.env.REDIS_USERNAME,
          password: process.env.REDIS_PASSWORD
        }
      }
    ]),
    JwtAuthModule,
    TaskModule,
    UserModule,
    ProjectModule,
    MailModule
  ],
  exports: ['INotificationsRepository', 'INotificationsService']
})
export class NotificationsModule {}
