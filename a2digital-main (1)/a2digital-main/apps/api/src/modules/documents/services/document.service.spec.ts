import { randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import {
  ProjectStatus,
  Roles,
  type Task,
  type TaskDocument,
  TaskStatuses,
  UserTypes
} from 'database';
import type { ICreateCompanyDTO } from 'src/modules/companies/dtos';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { ICompanyDepartmentProjectsRepository } from 'src/modules/companies/repositories/CompanyDepartmentProjectsRepository/ICompanyDepartmentProjects.repository';
import { FakeCompanyDepartmentProjectsRepository } from 'src/modules/companies/repositories/CompanyDepartmentProjectsRepository/fakes/FakeCompanyDepartmentProjects.repository';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import type { ICreateProjectDTO } from 'src/modules/projects/dtos/ICreateProjectDTO';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/ProjectStatus.enum';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { ICreateScopeDTO } from 'src/modules/scopes/dtos';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';
import { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import type { ICreateTaskDTO } from 'src/modules/tasks/dtos';
import type { ITaskDocumentsRepository } from 'src/modules/tasks/repositories/TaskDocumentsRepository/ITaskDocumentsRepository';
import { FakeTaskDocumentsRepository } from 'src/modules/tasks/repositories/TaskDocumentsRepository/fake/FakeTaskDocumentsRepository';
import type { ITaskPendenciesRepository } from 'src/modules/tasks/repositories/TaskPendenciesRepository/ITaskPendenciesRepository';
import { FakeTaskPendenciesRepository } from 'src/modules/tasks/repositories/TaskPendenciesRepository/fakes/FakeTaskPendenciesRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import type { ICreateUserRepositoryDTO } from 'src/modules/users/dto';
import type { User } from 'src/modules/users/entities/User.entity';
import type { IUserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/IUserProjects.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { StorageService, type SuccessResponse } from 'storage';
import { DocumentService } from './document.service';

const currentDate = new Date();
const file = '' as unknown as Express.Multer.File;
const containerName = 'project-';

describe('DocumentService', () => {
  let projectData: Project;
  let taskData: Task;
  let companyData: Company;
  let userData: User;
  let scopeData: Scope;
  let taskDocumentData: TaskDocument;
  let fileData: SuccessResponse;

  let documentService: DocumentService;
  let projectsRepository: FakeProjectRepository;
  let companiesRepository: ICompaniesRepository;
  let tasksRepository: ITaskRepository;
  let documentsRepository: IDocumentsRepository;
  let taskDocumentsRepository: ITaskDocumentsRepository;
  let scopeRepository: IScopeRepository;
  let taskPendenciesRepository: ITaskPendenciesRepository;
  let companyDepartmentProjectsRepository: ICompanyDepartmentProjectsRepository;
  let userProjectsRepository: IUserProjectsRepository;
  let storageService: StorageService;
  let clientMock: ClientProxy;
  let usersRepository: FakeUsersRepository;

  beforeEach(async () => {
    usersRepository = new FakeUsersRepository(companiesRepository);
    companiesRepository = new FakeCompaniesRepository(usersRepository);
    scopeRepository = new FakeScopeRepository();
    taskPendenciesRepository = new FakeTaskPendenciesRepository();
    companyDepartmentProjectsRepository = new FakeCompanyDepartmentProjectsRepository();
    documentsRepository = new FakeDocumentsRepository();
    tasksRepository = new FakeTaskRepository(
      usersRepository,
      companiesRepository,
      scopeRepository,
      projectsRepository,
      userProjectsRepository
    );
    projectsRepository = new FakeProjectRepository(
      companiesRepository,
      usersRepository,
      scopeRepository,
      tasksRepository,
      taskPendenciesRepository,
      taskDocumentsRepository,
      companyDepartmentProjectsRepository,
      userProjectsRepository
    );
    taskDocumentsRepository = new FakeTaskDocumentsRepository(
      projectsRepository,
      scopeRepository,
      tasksRepository
    );

    storageService = new StorageService();

    fileData = {
      id: faker.string.uuid(),
      fileName: faker.word.words(1),
      fileExtension: 'png',
      url: faker.internet.url()
    };

    clientMock = {
      emit: jest.fn()
    } as unknown as ClientProxy;

    documentService = new DocumentService(
      projectsRepository,
      documentsRepository,
      tasksRepository,
      taskDocumentsRepository,
      clientMock,
      storageService
    );

    const companyToCreate: ICreateCompanyDTO = {
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    };

    companyData = await companiesRepository.create(companyToCreate);

    const userToCreate: ICreateUserRepositoryDTO = {
      name: 'any_name',
      email: 'any_email@example.com',
      role: Roles.COWORKER,
      type: UserTypes.CUSTOMER,
      companyId: companyData.id
    };

    const projectToCreate: ICreateProjectDTO = {
      title: 'title',
      companyId: companyData.id,
      pending: false,
      status: EProjectStatus.OPENING,
      externalId: 'externalId',
      estimatedAt: currentDate
    };

    [userData, projectData] = await Promise.all([
      usersRepository.create(userToCreate),
      projectsRepository.create(projectToCreate)
    ]);

    const scopeToCreate: ICreateScopeDTO = {
      title: 'any_scope_title',
      externalId: 'any_scope_external_id',
      projectId: projectData.id
    };

    scopeData = await scopeRepository.create(scopeToCreate);

    const taskToCreate: ICreateTaskDTO = {
      title: 'title',
      status: 'OPEN',
      estimatedAt: new Date(),
      description: 'description',
      externalId: '01234',
      operationalTicket: 'operationalTicket',
      protocol: '1234',
      protocoled: new Date(),
      scopeId: scopeData.id,
      assignedTo: userData.id,
      stepFlow: ProjectStatus.OPENING
    };

    taskData = await tasksRepository.create(taskToCreate);

    const taskDocumentToCreate = {
      title: 'title',
      taskId: taskData.id,
      documentId: null
    };

    taskDocumentData = await taskDocumentsRepository.create(taskDocumentToCreate);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('uploadDocument', () => {
    describe('success case', () => {
      it('should be able to call the upload method for the Customer user type', async () => {
        const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
        uploadFileMock.mockResolvedValue(fileData);

        await documentService.uploadDocument({
          userType: UserTypes.CUSTOMER,
          document: file,
          idNav: projectData.idNav,
          taskId: taskData.idNav
        });

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + projectData.idNav);
        expect(clientMock.emit).toHaveBeenCalledTimes(1);
        expect(clientMock.emit).toHaveBeenCalledWith('uploadDocumentsCustomer', {
          responsibleEmail: userData.email,
          operationalTicket: taskData.operationalTicket
        });

        const [taskDocument, document] = await Promise.all([
          taskDocumentsRepository.findByTaskId(taskData.id),
          documentsRepository.findByUrl(fileData.fileName)
        ]);

        expect(taskDocument).toStrictEqual(
          expect.objectContaining({
            documentId: document.id,
            taskId: taskData.id
          })
        );
      });

      it('should be able to call the upload method for the A2 user type', async () => {
        const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
        uploadFileMock.mockResolvedValue(fileData);

        await documentService.uploadDocument({
          userType: UserTypes.A2,
          document: file,
          idNav: projectData.idNav,
          taskId: taskData.idNav
        });

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + projectData.idNav);
        expect(clientMock.emit).toHaveBeenCalledTimes(1);
        expect(clientMock.emit).toHaveBeenCalledWith('uploadDocumentsA2', {
          projectId: projectData.idNav,
          operationalTicket: taskData.operationalTicket
        });

        const [taskDocument, document] = await Promise.all([
          taskDocumentsRepository.findByTaskId(taskData.id),
          documentsRepository.findByUrl(fileData.fileName)
        ]);

        expect(taskDocument).toStrictEqual(
          expect.objectContaining({
            documentId: document.id,
            taskId: taskData.id
          })
        );
      });
    });

    describe('failure case', () => {
      it('should throw an error when a project is not found', async () => {
        const INVALID_PROJECT_ID = randomUUID();

        expect.assertions(2);

        try {
          await documentService.uploadDocument({
            userType: UserTypes.CUSTOMER,
            document: file,
            idNav: INVALID_PROJECT_ID,
            taskId: taskData.idNav
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `Project with id = ${INVALID_PROJECT_ID} not found`
          );
        }
      });

      it('should throw an error when a task is not found', async () => {
        const INVALID_TASK_ID = randomUUID();

        expect.assertions(2);

        try {
          await documentService.uploadDocument({
            userType: UserTypes.CUSTOMER,
            document: file,
            idNav: projectData.idNav,
            taskId: INVALID_TASK_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty('message', `Task with id = ${INVALID_TASK_ID} not found`);
        }
      });

      it('should throw an error when a document is not found', async () => {
        const taskWithoutDocument = await tasksRepository.create({
          title: 'any_task_title',
          description: 'any_task_description',
          externalId: 'any_task_external_id',
          scopeId: scopeData.id,
          status: TaskStatuses.OPEN,
          stepFlow: ProjectStatus.OPENING
        });

        expect.assertions(2);

        try {
          await documentService.uploadDocument({
            userType: UserTypes.CUSTOMER,
            document: file,
            idNav: projectData.idNav,
            taskId: taskWithoutDocument.idNav
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `Task document with task id = ${taskWithoutDocument.idNav} not found`
          );
        }
      });
    });
  });

  describe('listDocument', () => {
    describe('success case', () => {
      it('should be able to call list method', async () => {
        const listFilesMock = jest.spyOn(storageService, 'listFiles');
        listFilesMock.mockResolvedValue([fileData]);

        await documentService.listDocuments(projectData.externalId);

        expect(listFilesMock).toHaveBeenCalledTimes(1);
        expect(listFilesMock).toHaveBeenCalledWith(containerName + projectData.idNav);
      });
    });

    describe('failure case', () => {
      it('should throw an error when a task document external id not found', async () => {
        const INVALID_PROJECT_EXTERNAL_ID = 'A2!4982083.1';

        expect.assertions(2);

        try {
          await documentService.listDocuments(INVALID_PROJECT_EXTERNAL_ID);
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `Project with external id = ${INVALID_PROJECT_EXTERNAL_ID} not found`
          );
        }
      });
    });
  });

  describe('deleteDocument', () => {
    describe('success case', () => {
      it('should be able to call delete method', async () => {
        const url = 'A2!234953.1';

        const document = await documentsRepository.create({ url });

        await taskDocumentsRepository.update({
          id: taskDocumentData.id,
          documentId: document.id
        });

        const deleteFileMock = jest.spyOn(storageService, 'deleteFile');
        deleteFileMock.mockResolvedValue(null);

        await documentService.deleteDocument(url);

        expect(deleteFileMock).toHaveBeenCalledTimes(1);
        expect(deleteFileMock).toHaveBeenCalledWith(url, containerName + projectData.idNav);

        const [findDocument, findTaskDocument] = await Promise.all([
          documentsRepository.findById(document.idNav),
          taskDocumentsRepository.findByTaskId(taskData.id)
        ]);

        expect(findDocument).toBeUndefined();
        expect(findTaskDocument.documentId).toBe(null);
      });
    });

    describe('failure case', () => {
      it('should throw an error when a document url not found', async () => {
        const INVALID_TASK_DOCUMENT_URL = 'A2!4982083.1';

        expect.assertions(2);

        try {
          await documentService.deleteDocument(INVALID_TASK_DOCUMENT_URL);
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `Document with url = ${INVALID_TASK_DOCUMENT_URL} not found`
          );
        }
      });
    });
  });
});
