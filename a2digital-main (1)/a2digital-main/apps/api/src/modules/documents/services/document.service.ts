import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { UserTypes } from 'database';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { ITaskDocumentsRepository } from 'src/modules/tasks/repositories/TaskDocumentsRepository/ITaskDocumentsRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { StorageService } from 'storage';
import type { SuccessResponse } from 'storage';

@Injectable()
export class DocumentService {
  private readonly containerName = 'project-';
  constructor(
    @Inject('IProjectRepository')
    private projectsRepository: IProjectRepository,
    @Inject('IDocumentsRepository')
    private documentsRepository: IDocumentsRepository,
    @Inject('ITaskRepository')
    private tasksRepository: ITaskRepository,
    @Inject('ITaskDocumentsRepository')
    private taskDocumentsRepository: ITaskDocumentsRepository,
    @Inject('NOTIFICATIONS_SERVICE')
    private client: ClientProxy,
    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  public async uploadDocument(data: {
    userType: UserTypes;
    document: Express.Multer.File;
    idNav: string;
    taskId: string;
  }): Promise<void> {
    const [project, task] = await Promise.all([
      this.projectsRepository.findByIdNav(data.idNav),
      this.tasksRepository.findByIdNav(data.taskId)
    ]);

    if (!project) {
      throw new NotFoundException(`Project with id = ${data.idNav} not found`);
    }

    if (!task) {
      throw new NotFoundException(`Task with id = ${data.taskId} not found`);
    }

    const taskDocument = await this.taskDocumentsRepository.findByTaskId(task.id);

    const documentUploaded = await this.storageService.uploadFile(
      data.document,
      this.containerName + project.idNav
    );

    const document = await this.documentsRepository.create({ url: documentUploaded.fileName });

    if (taskDocument) {
      await this.taskDocumentsRepository.update({
        id: taskDocument.id,
        documentId: document.id,
        title: data.document.originalname
      });
    } else {
      await this.taskDocumentsRepository.create({
        title: data.document.originalname,
        taskId: task.id,
        documentId: document.id
      });
    }
    if (data.userType === UserTypes.A2) {
      this.client.emit('uploadDocumentsA2', {
        projectId: project.idNav,
        operationalTicket: task.operationalTicket
      });
    }

    if (data.userType === UserTypes.CUSTOMER) {
      this.client.emit('uploadDocumentsCustomer', {
        responsibleEmail: task.assignedUser.email,
        operationalTicket: task.operationalTicket
      });
    }
  }

  public async listDocuments(projectExternalId: string): Promise<SuccessResponse[]> {
    const project = await this.projectsRepository.findByExternalId(projectExternalId);

    if (!project) {
      throw new NotFoundException(`Project with external id = ${projectExternalId} not found`);
    }

    return this.storageService.listFiles(this.containerName + project.idNav);
  }

  public async deleteDocument(url: string): Promise<void> {
    const document = await this.documentsRepository.findByUrl(url);

    if (!document) {
      throw new NotFoundException(`Document with url = ${url} not found`);
    }

    const taskDocument = await this.taskDocumentsRepository.findByDocumentId(document.id);

    if (!taskDocument) {
      throw new NotFoundException(`Task document with id = ${document.idNav} not found`);
    }

    await Promise.all([
      this.documentsRepository.delete(document.id),
      this.taskDocumentsRepository.delete(taskDocument.id),
      this.storageService.deleteFile(
        document.url,
        this.containerName + taskDocument.task.scope.project.idNav
      )
    ]);
  }

  public async downloadDocument(url: string) {
    const document = await this.documentsRepository.findByUrl(url);

    if (!document) {
      throw new NotFoundException(`Document with url = ${url} not found`);
    }

    const taskDocument = await this.taskDocumentsRepository.findByDocumentId(document.id);

    if (!taskDocument) {
      throw new NotFoundException(`Task document with id = ${document.idNav} not found`);
    }

    return this.storageService.generateTemporaryUrl(
      document.url,
      this.containerName + taskDocument.task.scope.project.idNav
    );
  }

  public async downloadById(id: string) {
    const document = await this.documentsRepository.findById(id);

    if (!document) {
      throw new NotFoundException(`Document with id = ${id} not found`);
    }

    const fullPath = document.url;
    const containerName = fullPath.substring(0, fullPath.lastIndexOf('/'));
    const fileName = fullPath.substring(fullPath.lastIndexOf('/') + 1);

    return this.storageService.generateTemporaryUrl(fileName, containerName.replace('/', ''));
  }
}
