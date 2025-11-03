import { Controller, Get, Inject, Req, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { type ITasksService, ITasksServiceToken } from '../services/TasksService';

@Controller('tasks')
@ApiTags('Tarefas')
export class TasksController {
  constructor(
    @Inject(ITasksServiceToken)
    private readonly tasksService: ITasksService
  ) {}

  @Get()
  @UseGuards(AuthGuard)
  public async findAll(@Req() req: Request) {
    const user = req.user;
    const query = req.query;

    const tasks = await this.tasksService.findAll({
      user,
      page: Number(query.page) || 1,
      per: Number(query.per) || 15,
      taskIds: (query.taskIds || []) as [string]
    });

    return tasks.map((task) => ({
      id: task.idNav,
      title: task.title,
      status: task.status,
      step_flow: task.stepFlow,
      created_at: task.createdAt,
      updated_at: task.updatedAt
    }));
  }
}
