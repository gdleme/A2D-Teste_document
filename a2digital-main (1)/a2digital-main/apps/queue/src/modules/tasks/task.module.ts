import { NetOfficeModule } from '@a2digital/netoffice';
import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { TaskRepository } from './repositories/TasksRepository/implementations/TaskRepository';

@Module({
  imports: [NetOfficeModule],
  providers: [
    PrismaService,
    {
      provide: 'ITaskRepository',
      useClass: TaskRepository
    }
  ],
  exports: ['ITaskRepository']
})
export class TaskModule {}
