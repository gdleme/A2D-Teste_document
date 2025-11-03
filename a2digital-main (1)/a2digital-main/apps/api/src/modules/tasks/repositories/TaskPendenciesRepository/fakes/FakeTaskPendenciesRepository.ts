import { randomInt, randomUUID } from 'node:crypto';
import type { TaskPendency } from 'database';
import type { CreatePendencyDTO, UpdatePendencyDTO } from 'src/modules/tasks/dtos';
import type { ITaskPendenciesRepository } from '../ITaskPendenciesRepository';

export class FakeTaskPendenciesRepository implements ITaskPendenciesRepository {
  private taskPendencies: TaskPendency[] = [];

  public async create(data: CreatePendencyDTO): Promise<TaskPendency> {
    const taskPendency: TaskPendency = {
      id: randomInt(20),
      idNav: randomUUID(),
      taskId: data.taskId,
      title: data.title,
      externalBuild184Id: randomUUID(),
      externalBuild87Id: randomUUID(),
      protocolId: 1,
      status: '',
      issueAt: data.issueAt,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.taskPendencies.push(taskPendency);

    return taskPendency;
  }

  public async findByExternalId(externalId: string): Promise<TaskPendency | null> {
    return (
      this.taskPendencies.find((taskPendency) => taskPendency.externalBuild184Id === externalId) ||
      null
    );
  }

  public async findByTaskPendencyId(taskPendencyId: number): Promise<TaskPendency | null> {
    return this.taskPendencies.find((taskPendency) => taskPendency.id === taskPendencyId) || null;
  }

  public async findByTaskId(taskId: number): Promise<TaskPendency[]> {
    return this.taskPendencies.filter((taskPendency) => taskPendency.taskId === taskId);
  }

  public async findByTitle(title: string): Promise<TaskPendency[]> {
    return this.taskPendencies.filter((taskPendency) => taskPendency.title === title);
  }

  public async update(data: UpdatePendencyDTO): Promise<TaskPendency> {
    const findIndex = this.taskPendencies.findIndex((findTask) => findTask.id === data.id);

    if (findIndex < 0) return null;

    this.taskPendencies[findIndex] = Object.assign(this.taskPendencies[findIndex], data);

    return this.taskPendencies[findIndex];
  }
}
