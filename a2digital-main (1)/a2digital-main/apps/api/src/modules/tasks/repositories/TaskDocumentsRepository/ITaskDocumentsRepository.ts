import type { CreateTaskDocumentDTO } from 'src/modules/tasks/dtos/CreateTaskDocument.dto';
import type { TaskDocument } from 'src/modules/tasks/entities/TaskDocument';

export interface ITaskDocumentsRepository {
  create(data: CreateTaskDocumentDTO): Promise<TaskDocument>;
  delete(id: number): Promise<void>;
  findByTaskId(taskId: number): Promise<TaskDocument | null>;
  findByDocumentId(documentId: number): Promise<TaskDocument | null>;
  findByTitle(title: string): Promise<TaskDocument[]>;
  update(data: { id: number; documentId: number; title: string });
  updateByDocumentId(documentId: number): Promise<{ count: number }>;
}
