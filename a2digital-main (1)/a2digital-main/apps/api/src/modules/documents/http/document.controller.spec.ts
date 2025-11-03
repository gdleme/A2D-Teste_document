import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import {
  type Company,
  type Project,
  Roles,
  type Scope,
  type Task,
  type TaskDocument,
  TaskStatuses,
  type User,
  UserTypes
} from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import { EProjectStatus } from 'src/modules/projects/enums/ProjectStatus.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { StorageService, type SuccessResponse } from 'storage';
import * as request from 'supertest';

jest.mock('../../../../../../packages/storage/src/storage.service.ts');

describe('DocumentController', () => {
  let app: INestApplication;
  let prismaService: PrismaService;
  let authService: AuthService;

  let token: string;
  let tokenA2: string;

  let projectData: Project;
  let userCustomerData: User;
  let userA2Data: User;
  let companyData: Company;
  let scopeData: Scope;
  let taskData: Task;
  let taskDocumentData: TaskDocument;

  const mockClientProxy = {
    emit: jest.fn()
  };

  const mockStorageService = {
    getBlobClient: jest.fn(),
    uploadFile: jest.fn(),
    getFile: jest.fn(),
    deleteFile: jest.fn(),
    generateTemporaryUrl: jest.fn(),
    getFileNameAndExtension: jest.fn()
  };

  const buffer = Buffer.from('fileContents');
  const document = {
    fieldname: 'document',
    originalname: 'document.txt',
    encoding: '7bit',
    mimetype: 'text/plain',
    buffer: buffer,
    size: 12
  };
  const containerName = 'project-';
  const fileData: SuccessResponse = {
    id: '1',
    fileName: 'any_image',
    fileExtension: 'png',
    url: 'any_url'
  };

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    })
      .overrideProvider(StorageService)
      .useValue(mockStorageService)
      .overrideProvider('NOTIFICATIONS_SERVICE')
      .useValue(mockClientProxy)
      .compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);
    app = appModule.createNestApplication();

    companyData = await prismaService.company.create({
      data: {
        name: faker.company.name(),
        document: faker.string.uuid(),
        externalId: faker.string.uuid()
      }
    });

    userCustomerData = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: Roles.ADMIN,
        type: UserTypes.CUSTOMER,
        companyId: companyData.id
      }
    });

    userA2Data = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: Roles.ADMIN,
        type: UserTypes.A2,
        companyId: companyData.id
      }
    });

    projectData = await prismaService.project.create({
      data: {
        title: faker.commerce.product(),
        externalId: faker.string.uuid(),
        pending: true,
        status: EProjectStatus.OPENING,
        companyId: companyData.id
      }
    });

    scopeData = await prismaService.scope.create({
      data: {
        title: faker.commerce.productName(),
        externalId: faker.string.uuid(),
        projectId: projectData.id
      }
    });

    taskData = await prismaService.task.create({
      data: {
        title: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        externalId: faker.string.uuid(),
        assignedTo: userCustomerData.id,
        scopeId: scopeData.id
      }
    });

    taskDocumentData = await prismaService.taskDocument.create({
      data: {
        title: faker.commerce.productName(),
        taskId: taskData.id
      }
    });

    token = await authService.generateToken(userCustomerData, true);
    token = `Bearer ${token}`;

    tokenA2 = await authService.generateToken(userA2Data, true);
    tokenA2 = `Bearer ${tokenA2}`;

    await app.init();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  afterAll(async () => {
    await prismaService.taskDocument.delete({ where: { id: taskDocumentData.id } });
    await prismaService.task.deleteMany({ where: { scopeId: scopeData.id } });
    await prismaService.scope.delete({ where: { id: scopeData.id } });
    await prismaService.project.delete({ where: { id: projectData.id } });
    await prismaService.user.deleteMany({
      where: {
        id: { in: [userCustomerData.id, userA2Data.id] }
      }
    });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  beforeEach(() => {
    mockStorageService.getBlobClient.mockResolvedValue({});
    mockStorageService.uploadFile.mockResolvedValue(fileData);
    mockStorageService.getFile.mockResolvedValue(new ReadableStream());
    mockStorageService.generateTemporaryUrl.mockResolvedValue(fileData.url);
    mockStorageService.deleteFile.mockResolvedValue('File deleted successfully.');
    mockStorageService.getFileNameAndExtension.mockReturnValue({
      name: fileData.fileName,
      extension: fileData.fileExtension
    });
    mockClientProxy.emit.mockReturnValue(null);
  });

  it('should be defined', () => {
    expect(app).toBeDefined();
  });

  describe('uploadDocument', () => {
    describe('success case', () => {
      it('should be possible to upload a document by an Customer user', async () => {
        const mockStorageServiceSpy = jest.spyOn(mockStorageService, 'uploadFile');
        const mockClientProxySpy = jest.spyOn(mockClientProxy, 'emit');

        const response = await request(app.getHttpServer())
          .post(`/documents/${projectData.idNav}`)
          .set('Authorization', token)
          .attach('document', buffer, 'document.txt')
          .field('taskId', taskData.idNav);

        const taskDocument = await prismaService.taskDocument.findFirst({
          where: { id: taskDocumentData.id }
        });
        await prismaService.document.delete({ where: { id: taskDocument.documentId } });

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
        expect(mockStorageServiceSpy).toHaveBeenCalledTimes(1);
        expect(mockStorageServiceSpy).toHaveBeenCalledWith(
          document,
          containerName + projectData.idNav
        );
        expect(mockClientProxySpy).toHaveBeenCalledTimes(1);
        expect(mockClientProxySpy).toHaveBeenCalledWith('uploadDocumentsCustomer', {
          responsibleEmail: userCustomerData.email,
          operationalTicket: taskData.operationalTicket
        });
      });

      it('should be possible to upload a document by an A2 user', async () => {
        const mockStorageServiceSpy = jest.spyOn(mockStorageService, 'uploadFile');
        const mockClientProxySpy = jest.spyOn(mockClientProxy, 'emit');

        const response = await request(app.getHttpServer())
          .post(`/documents/${projectData.idNav}`)
          .set('Authorization', tokenA2)
          .attach('document', buffer, 'document.txt')
          .field('taskId', taskData.idNav);

        const taskDocument = await prismaService.taskDocument.findFirst({
          where: { id: taskDocumentData.id }
        });
        await prismaService.document.delete({ where: { id: taskDocument.documentId } });

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
        expect(mockStorageServiceSpy).toHaveBeenCalledTimes(1);
        expect(mockStorageServiceSpy).toHaveBeenCalledWith(
          document,
          containerName + projectData.idNav
        );
        expect(mockClientProxySpy).toHaveBeenCalledTimes(1);
        expect(mockClientProxySpy).toHaveBeenCalledWith('uploadDocumentsA2', {
          projectId: projectData.idNav,
          operationalTicket: taskData.operationalTicket
        });
      });
    });

    describe('failure case', () => {
      it('should throw an error when a project is not found', async () => {
        const response = await request(app.getHttpServer())
          .post('/documents/non-existing-project-id')
          .set('Authorization', token)
          .attach('document', buffer, 'document.txt')
          .field('taskId', taskData.idNav);

        expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
        expect(response.body).toEqual({
          message: 'Project with id = non-existing-project-id not found',
          error: 'Not Found',
          statusCode: HttpStatus.NOT_FOUND
        });
      });

      it('should throw an error when a task is not found', async () => {
        const response = await request(app.getHttpServer())
          .post(`/documents/${projectData.idNav}`)
          .set('Authorization', token)
          .attach('document', buffer, 'document.txt')
          .field('taskId', 'non-existing-task-id');

        expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
        expect(response.body).toEqual({
          message: 'Task with id = non-existing-task-id not found',
          error: 'Not Found',
          statusCode: HttpStatus.NOT_FOUND
        });
      });

      it('should throw an error when a document is not found', async () => {
        const taskWithoutDocument = await prismaService.task.create({
          data: {
            title: faker.commerce.productName(),
            description: faker.commerce.productDescription(),
            externalId: faker.string.uuid(),
            scopeId: scopeData.id,
            status: TaskStatuses.OPEN
          }
        });

        const response = await request(app.getHttpServer())
          .post(`/documents/${projectData.idNav}`)
          .set('Authorization', token)
          .attach('document', buffer, 'document.txt')
          .field('taskId', taskWithoutDocument.idNav);

        expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
        expect(response.body).toEqual({
          message: `Task document with task id = ${taskWithoutDocument.idNav} not found`,
          error: 'Not Found',
          statusCode: HttpStatus.NOT_FOUND
        });
      });
    });
  });

  describe('deleteDocument', () => {
    describe('success case', () => {
      it('should be possible to delete a document', async () => {
        const documentSent = await prismaService.document.create({
          data: {
            url: faker.string.uuid()
          }
        });

        await prismaService.taskDocument.update({
          where: {
            id: taskDocumentData.id
          },
          data: {
            documentId: documentSent.id
          }
        });

        const mockStorageServiceSpy = jest.spyOn(mockStorageService, 'deleteFile');

        const response = await request(app.getHttpServer())
          .delete(`/documents/delete/${documentSent.url}`)
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
        expect(mockStorageServiceSpy).toHaveBeenCalledTimes(1);
        expect(mockStorageServiceSpy).toHaveBeenCalledWith(
          documentSent.url,
          containerName + projectData.idNav
        );

        const taskDocumentUpdated = await prismaService.taskDocument.findUnique({
          where: {
            id: taskDocumentData.id
          }
        });

        expect(taskDocumentUpdated.documentId).toBe(null);
      });
    });

    describe('failure case', () => {
      it('should throw an error when a document url not found', async () => {
        const INVALID_TASK_DOCUMENT_URL = 'A2!4982083.1';

        const response = await request(app.getHttpServer())
          .delete(`/documents/delete/${INVALID_TASK_DOCUMENT_URL}`)
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
        expect(response.body).toEqual({
          message: `Document with url = ${INVALID_TASK_DOCUMENT_URL} not found`,
          error: 'Not Found',
          statusCode: HttpStatus.NOT_FOUND
        });
      });
    });
  });
});
