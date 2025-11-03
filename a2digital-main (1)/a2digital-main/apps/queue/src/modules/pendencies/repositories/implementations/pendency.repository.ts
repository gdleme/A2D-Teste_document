import { Inject, Injectable } from '@nestjs/common';
import type { TaskPendency } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { CreatePendencyDTO } from '../../dtos/CreatePendency.dto';
import type { UpdatePendencyDTO } from '../../dtos/UpdatePendency.dto';
import type { IPendenciesRepository } from '../pendency.repository.interface';

@Injectable()
export class PendenciesRepository implements IPendenciesRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: CreatePendencyDTO): Promise<TaskPendency> {
    return this.repository.taskPendency.create({
      data: {
        title: data.title,
        taskId: data.taskId,
        status: data.status,
        issueAt: data.issueAt,
        protocolId: data.protocolId,
        externalBuild184Id: data.externalBuild184Id,
        externalBuild87Id: data.externalBuild87Id
      }
    });
  }

  public async findByExternalId(externalId: string): Promise<TaskPendency | null> {
    return this.repository.taskPendency.findFirst({
      where: { OR: [{ externalBuild184Id: externalId }, { externalBuild87Id: externalId }] }
    });
  }

  public async update(data: UpdatePendencyDTO): Promise<TaskPendency> {
    return this.repository.taskPendency.update({
      where: { id: data.id },
      data: { title: data.title, status: data.status, issueAt: data.issueAt }
    });
  }

  public async findLastByTaskId(id: number): Promise<TaskPendency | null> {
    const pendencies = await this.repository.taskPendency.findMany({
      where: { taskId: id },
      orderBy: { id: 'desc' },
      take: 1
    });

    if (pendencies.length > 0) return pendencies[0];

    return null;
  }
}
