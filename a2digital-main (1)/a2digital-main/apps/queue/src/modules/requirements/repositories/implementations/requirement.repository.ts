import { Inject, Injectable } from '@nestjs/common';
import type { Document, TaskDocument } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { CreateRequirementDTO } from '../../dtos/CreateRequirement.dto';
import type { IRequirementsRepository } from '../requirement.repository.interface';

@Injectable()
export class RequirementsRepository implements IRequirementsRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: CreateRequirementDTO): Promise<TaskDocument> {
    return this.repository.taskDocument.create({
      data: { title: data.title, taskId: data.taskId, documentId: data.documentId }
    });
  }

  public async createDocument(url: string): Promise<Document> {
    return this.repository.document.create({ data: { url } });
  }
}
