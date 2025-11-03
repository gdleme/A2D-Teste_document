import { Inject, Injectable } from '@nestjs/common';
import type { CreateTaskDocumentDTO } from 'src/modules/tasks/dtos/CreateTaskDocument.dto';
import type { TaskDocument } from 'src/modules/tasks/entities/TaskDocument';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { ITaskDocumentsRepository } from '../ITaskDocumentsRepository';

@Injectable()
export class TaskDocumentsRepository implements ITaskDocumentsRepository {
  constructor(
    @Inject(PrismaService)
    private repository: PrismaService
  ) {}

  public async create(data: CreateTaskDocumentDTO): Promise<TaskDocument> {
    return this.repository.taskDocument.create({ data });
  }

  public async delete(id: number): Promise<void> {
    await this.repository.taskDocument.delete({ where: { id } });
  }

  public async findByTaskId(taskId: number): Promise<TaskDocument | null> {
    return this.repository.taskDocument.findFirst({ where: { taskId } });
  }

  public async findByDocumentId(documentId: number): Promise<TaskDocument | null> {
    return this.repository.taskDocument.findFirst({
      where: { documentId },
      include: {
        task: {
          include: {
            scope: {
              include: {
                project: true
              }
            }
          }
        }
      }
    });
  }

  public async findByTitle(title: string): Promise<TaskDocument[]> {
    return this.repository.taskDocument.findMany({
      where: {
        title: {
          contains: title,
          mode: 'insensitive'
        }
      }
    });
  }

  public async update(data: { id: number; documentId: number; title: string }): Promise<any> {
    return this.repository.taskDocument.update({
      where: {
        id: data.id
      },
      data: {
        title: data.title,
        documentId: data.documentId
      }
    });
  }

  public async updateByDocumentId(documentId: number): Promise<{ count: number }> {
    return this.repository.taskDocument.updateMany({
      where: { documentId },
      data: { documentId: null }
    });
  }
}
