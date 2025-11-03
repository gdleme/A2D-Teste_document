import type { Document, TaskDocument } from 'database';
import type { CreateRequirementDTO } from '../../dtos/CreateRequirement.dto';
import type { IRequirementsRepository } from '../requirement.repository.interface';

export class FakeRequirementRepository implements IRequirementsRepository {
  private taskDocuments: TaskDocument[] = [];

  public async create(data: CreateRequirementDTO): Promise<TaskDocument> {
    const currentDate = new Date();

    const taskDocument: TaskDocument = {
      id: this.taskDocuments.length + 1,
      idNav: (this.taskDocuments.length + 1).toString(),
      title: data.title,
      taskId: data.taskId,
      documentId: null,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    this.taskDocuments.push(taskDocument);

    return taskDocument;
  }

  public async createDocument(url: string): Promise<Document> {
    throw new Error('Method not implemented.');
  }
}
