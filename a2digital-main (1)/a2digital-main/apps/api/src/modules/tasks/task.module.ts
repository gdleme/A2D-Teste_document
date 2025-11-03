import { Module } from '@nestjs/common';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { NetOfficeAPI } from 'src/shared/providers';
import { TasksController } from './http/tasks.controller';
import { TicketNetOfficeJob } from './jobs/ticketNetOffice.job';
import { TaskDocumentsRepository } from './repositories/TaskDocumentsRepository/implementations/TaskDocumentsRepository';
import { TaskPendenciesRepository } from './repositories/TaskPendenciesRepository/implementations/TaskPendenciesRepository';
import { TaskRepository } from './repositories/TasksRepository/implementations/TaskRepository';
import { ITasksServiceToken, TasksService } from './services/TasksService';

@Module({
  imports: [JwtAuthModule],
  controllers: [TasksController],
  providers: [
    PrismaService,
    {
      provide: 'ITaskRepository',
      useClass: TaskRepository
    },
    {
      provide: 'ITaskDocumentsRepository',
      useClass: TaskDocumentsRepository
    },
    {
      provide: 'ITaskPendenciesRepository',
      useClass: TaskPendenciesRepository
    },
    {
      provide: 'IApiProvider',
      useClass: NetOfficeAPI
    },
    {
      provide: ITasksServiceToken,
      useClass: TasksService
    },
    TicketNetOfficeJob
  ],
  exports: [
    'ITaskRepository',
    'ITaskDocumentsRepository',
    TicketNetOfficeJob,
    'ITaskPendenciesRepository'
  ]
})
export class TaskModule {}
