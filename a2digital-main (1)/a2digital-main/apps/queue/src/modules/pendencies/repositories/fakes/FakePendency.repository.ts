import { randomUUID } from 'node:crypto';
import type { TaskPendency } from 'database';
import type { CreatePendencyDTO } from '../../dtos/CreatePendency.dto';
import type { UpdatePendencyDTO } from '../../dtos/UpdatePendency.dto';
import type { IPendenciesRepository } from '../pendency.repository.interface';

export class FakePendenciesRepository implements IPendenciesRepository {
  public async findLastByTaskId(id: number): Promise<TaskPendency | null> {
    throw new Error('Method not implemented.');
  }
  private taskPendencies: TaskPendency[] = [];

  public async create(data: CreatePendencyDTO): Promise<TaskPendency> {
    const currentDate = new Date();

    const taskPendency: TaskPendency = {
      id: this.taskPendencies.length + 1,
      idNav: randomUUID(),
      title: data.title,
      issueAt: data.issueAt,
      taskId: data.taskId,
      protocolId: 1,
      status: '',
      externalBuild184Id: randomUUID(),
      externalBuild87Id: randomUUID(),
      createdAt: currentDate,
      updatedAt: currentDate
    };

    this.taskPendencies.push(taskPendency);

    return taskPendency;
  }

  public async findByExternalId(externalId: string): Promise<TaskPendency> {
    return (
      this.taskPendencies.find((taskPendency) => taskPendency.externalBuild184Id === externalId) ||
      null
    );
  }

  public async update(data: UpdatePendencyDTO): Promise<TaskPendency> {
    const findIndex = this.taskPendencies.findIndex((taskPendency) => taskPendency.id === data.id);

    if (findIndex < 0) {
      return null;
    }

    this.taskPendencies[findIndex] = {
      ...this.taskPendencies[findIndex],
      title: data.title
    };

    return this.taskPendencies[findIndex];
  }
}
