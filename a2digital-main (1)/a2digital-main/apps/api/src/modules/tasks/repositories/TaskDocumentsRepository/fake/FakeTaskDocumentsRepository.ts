import { randomInt, randomUUID } from 'crypto';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';
import type { CreateTaskDocumentDTO } from 'src/modules/tasks/dtos/CreateTaskDocument.dto';
import type { TaskDocument } from 'src/modules/tasks/entities/TaskDocument';
import type { ITaskRepository } from '../../TasksRepository/ITaskRepository';
import type { ITaskDocumentsRepository } from '../ITaskDocumentsRepository';

export class FakeTaskDocumentsRepository implements ITaskDocumentsRepository {
  private taskDocuments: TaskDocument[] = [];
  constructor(
    private projectRepository: IProjectRepository,
    private scopesRepository: IScopeRepository,
    private tasksRepository: ITaskRepository
  ) {}

  public async create(data: CreateTaskDocumentDTO): Promise<TaskDocument> {
    const taskDocument = {
      id: randomInt(20),
      idNav: randomUUID(),
      taskId: data.taskId,
      title: data.title,
      documentId: null,
      createdAt: new Date(),
      updatedAt: new Date()
    } as TaskDocument;

    this.taskDocuments.push(taskDocument);

    return taskDocument;
  }

  public async delete(id: number): Promise<void> {
    this.taskDocuments = this.taskDocuments.filter((taskDocument) => taskDocument.id !== id);
  }

  public async findByTaskId(taskId: number): Promise<TaskDocument | null> {
    return this.taskDocuments.find((taskDocument) => taskDocument.taskId === taskId) || null;
  }

  public async findByDocumentId(documentId: number): Promise<TaskDocument | null> {
    const taskDocument = this.taskDocuments.find(
      (taskDocument) => taskDocument.documentId === documentId
    );

    if (!taskDocument) {
      return null;
    }

    let task = await this.tasksRepository.findById(taskDocument.taskId);

    if (!task) {
      return taskDocument;
    }

    let scope = await this.scopesRepository.findById(task.scopeId);

    if (!scope) {
      return Object.assign(taskDocument, { task });
    }

    const project = await this.projectRepository.findById(scope.projectId);

    if (!project) {
      return Object.assign(taskDocument, { task: { ...task, scope } });
    }

    scope = Object.assign(scope, { project });
    task = Object.assign(task, { scope });

    return Object.assign(taskDocument, { task });
  }

  public async findByTitle(title: string): Promise<TaskDocument[]> {
    return this.taskDocuments.filter((taskDocument) => taskDocument.title === title);
  }

  update(data: { id: number; documentId: number }) {
    const findIndex = this.taskDocuments.findIndex(
      (findTaskDocument) => findTaskDocument.id === data.id
    );

    if (findIndex < 0) return null;

    this.taskDocuments[findIndex] = Object.assign(this.taskDocuments[findIndex], data);

    return this.taskDocuments[findIndex];
  }

  updateByDocumentId(documentId: number): Promise<{ count: number }> {
    const documentsToUpdateIndexes = this.taskDocuments
      .map((taskDocument, index) => (taskDocument.documentId === documentId ? index : -1))
      .filter((index) => index !== -1);

    if (documentsToUpdateIndexes.length === 0) {
      return Promise.resolve({ count: 0 });
    }

    documentsToUpdateIndexes.forEach((index) => {
      this.taskDocuments[index].documentId = null;
    });

    return Promise.resolve({ count: documentsToUpdateIndexes.length });
  }
}
