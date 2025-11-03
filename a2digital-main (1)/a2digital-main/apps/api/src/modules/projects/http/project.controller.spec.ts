import { randomUUID } from 'node:crypto';
/* eslint-disable camelcase */
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import {
  type Company,
  type Document,
  type Institution,
  type Project,
  ProjectStatus,
  Roles,
  type Scope,
  type Task,
  type TaskDocument,
  type User,
  type UserProject,
  UserTypes
} from 'database';
import { addDays } from 'date-fns';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';
import { EProjectStatusTranslate } from '../enums/ProjectStatus.enum';

describe('ProjectController', () => {
  let app: INestApplication;
  let prismaService: PrismaService;
  let authService: AuthService;

  let token: string;

  let projectData: Project;
  let scopeData: Scope;
  let taskData: Task;
  let userData: User;
  let userData2: User;
  let userProjectData: UserProject;
  let companyData: Company;
  let institutionData: Institution;
  let documentData: Document;
  let taskDocumentData: TaskDocument;

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);
    app = appModule.createNestApplication();

    institutionData = await prismaService.institution.create({
      data: {
        title: faker.company.name()
      }
    });

    documentData = await prismaService.document.create({
      data: {
        url: faker.string.uuid()
      }
    });

    companyData = await prismaService.company.create({
      data: {
        name: faker.company.name(),
        document: faker.string.uuid(),
        externalId: faker.string.uuid()
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: Roles.ADMIN,
        type: UserTypes.A2,
        companyId: companyData.id
      }
    });

    userData2 = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: Roles.ADMIN,
        type: UserTypes.CUSTOMER,
        companyId: companyData.id
      }
    });

    projectData = await prismaService.project.create({
      data: {
        title: faker.commerce.product(),
        externalId: faker.string.uuid(),
        pending: true,
        status: ProjectStatus.OPENING,
        estimatedAt: new Date(),
        companyId: companyData.id,
        comercialTicketNumber: faker.string.uuid()
      }
    });

    userProjectData = await prismaService.userProject.create({
      data: {
        userId: userData.id,
        projectId: projectData.id,
        role: 'ADMIN'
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
        externalId: faker.string.uuid(),
        scopeId: scopeData.id,
        description: faker.commerce.productDescription(),
        protocol: faker.string.uuid(),
        assignedTo: userData.id,
        institutionId: institutionData.id,
        serviceTitle: faker.word.words(),
        serviceCity: faker.location.city(),
        serviceUF: faker.location.state()
      }
    });

    taskDocumentData = await prismaService.taskDocument.create({
      data: {
        title: faker.commerce.productName(),
        documentId: documentData.id,
        taskId: taskData.id
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.taskDocument.deleteMany({
      where: { id: taskDocumentData.id }
    });
    await prismaService.task.delete({ where: { id: taskData.id } });
    await prismaService.scope.delete({ where: { id: scopeData.id } });
    await prismaService.userProject.delete({
      where: { id: userProjectData.id }
    });

    await prismaService.project.delete({ where: { id: projectData.id } });
    await prismaService.institution.delete({
      where: { id: institutionData.id }
    });
    await prismaService.document.delete({ where: { id: documentData.id } });
    await prismaService.user.deleteMany({ where: { id: { in: [userData.id, userData2.id] } } });
    await prismaService.company.delete({ where: { id: companyData.id } });

    await prismaService.$disconnect();
    await app.close();
  });

  it('should be defined', () => {
    expect(app).toBeDefined();
  });

  describe('listCase', () => {
    describe('success cases', () => {
      it('should be possible to list all projects from a company', async () => {
        const response = await request(app.getHttpServer())
          .get('/projects')
          .query({ companyId: companyData.idNav })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.OK);
        expect(response.body.data).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              id: projectData.idNav,
              title: projectData.title,
              pending: projectData.pending ? 'Sim' : 'Não',
              status: EProjectStatusTranslate[projectData.status],
              evolution: '0/1',
              created_at: projectData.createdAt.toISOString()
            })
          ])
        );
      });

      it('should be possible to list projects from a company by title', async () => {
        const response = await request(app.getHttpServer())
          .get('/projects')
          .query({ title: projectData.title })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.OK);
        expect(response.body.data).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              id: projectData.idNav,
              title: projectData.title,
              pending: projectData.pending ? 'Sim' : 'Não',
              status: EProjectStatusTranslate[projectData.status],
              evolution: '0/1',
              created_at: projectData.createdAt.toISOString()
            })
          ])
        );
      });

      it('should be possible to list a companies projects by registration date', async () => {
        const currentDate = new Date();
        const newDate = addDays(currentDate, 5);

        const project = await prismaService.project.create({
          data: {
            title: faker.commerce.product(),
            externalId: faker.string.uuid(),
            pending: true,
            status: ProjectStatus.OPENING,
            estimatedAt: new Date(),
            companyId: companyData.id,
            comercialTicketNumber: faker.string.uuid(),
            createdAt: newDate.toISOString()
          }
        });

        const response = await request(app.getHttpServer())
          .get('/projects')
          .query({ date: newDate })
          .set('Authorization', token);

        await prismaService.project.delete({ where: { id: project.id } });

        expect(response.statusCode).toBe(HttpStatus.OK);
        expect(response.body.data).toStrictEqual([
          expect.objectContaining({
            id: project.idNav,
            title: project.title,
            pending: project.pending ? 'Sim' : 'Não',
            status: EProjectStatusTranslate[project.status],
            created_at: project.createdAt.toISOString()
          })
        ]);
      });
    });

    describe('failure cases', () => {
      it('should return an error when user not found', async () => {
        const INVALID_USER_ID = randomUUID();

        let invalidToken = await authService.generateToken(
          { ...userData, idNav: INVALID_USER_ID },
          true
        );
        invalidToken = `Bearer ${invalidToken}`;

        const response = await request(app.getHttpServer())
          .get('/projects')
          .set('Authorization', invalidToken);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `User with id = ${INVALID_USER_ID} not found`,
          statusCode: HttpStatus.NOT_FOUND
        });
      });

      describe('a2', () => {
        it('should return an error when not found user by user filter', async () => {
          const INVALID_USER_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .get('/projects')
            .set('Authorization', token)
            .query({
              userId: INVALID_USER_ID
            });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `User with id = ${INVALID_USER_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when not found user by user filter', async () => {
          const INVALID_COMPANY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .get('/projects')
            .set('Authorization', token)
            .query({
              companyId: INVALID_COMPANY_ID
            });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `Company with id = ${INVALID_COMPANY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });
      });
    });
  });

  describe('findByIdCase', () => {
    describe('success case', () => {
      it('should be possible to find a project', async () => {
        const response = await request(app.getHttpServer())
          .get(`/projects/${projectData.idNav}`)
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.OK);
        expect(response.body.data).toStrictEqual(
          expect.objectContaining({
            id: projectData.idNav,
            external_id: projectData.externalId,
            comercial_ticket: projectData.comercialTicketNumber,
            title: projectData.title,
            pending: projectData.pending,
            estimated_at: new Date(projectData.estimatedAt).toISOString(),
            status: projectData.status,
            created_at: new Date(projectData.createdAt).toISOString(),
            company: {
              id: companyData.idNav,
              name: companyData.name
            },
            departments: [],
            user_projects: [
              {
                id: userData.idNav,
                name: userData.name
              }
            ],
            scopes: [
              {
                id: scopeData.idNav,
                title: scopeData.title,
                tasks: [
                  {
                    id: taskData.idNav,
                    description: taskData.description,
                    title: taskData.title,
                    operational_ticket: taskData.operationalTicket,
                    status: taskData.status,
                    protocol: taskData.protocol,
                    protocoled: taskData.protocoled,
                    service_title: taskData.serviceTitle,
                    service_city: taskData.serviceCity,
                    service_uf: taskData.serviceUF,
                    institution: {
                      title: institutionData.title
                    },
                    assigned_user: {
                      name: userData.name,
                      email: userData.email
                    },
                    task_pendencies: [],
                    task_documents: [
                      expect.objectContaining({
                        id: taskDocumentData.idNav,
                        title: taskDocumentData.title,
                        document: {
                          url: documentData.url
                        }
                      })
                    ]
                  }
                ]
              }
            ]
          })
        );
      });
    });

    describe('failure case', () => {
      it('should throw an error when project is not found', async () => {
        const INVALID_PROJECT_ID = randomUUID();

        const response = await request(app.getHttpServer())
          .get(`/projects/${INVALID_PROJECT_ID}`)
          .set('Authorization', token);

        expect(response.body).toEqual({
          message: `Project with id = ${INVALID_PROJECT_ID} not found`,
          error: 'Not Found',
          statusCode: 404
        });
      });
    });
  });

  describe('assignProjectToUsersCase', () => {
    it('should be able to associate a project with multiple users', async () => {
      const response = await request(app.getHttpServer())
        .post('/projects/users')
        .set('Authorization', token)
        .send({
          projectId: projectData.idNav,
          userIds: [userData2.idNav]
        });

      await prismaService.userProject.deleteMany({ where: { userId: userData2.id } });

      expect(response.status).toBe(HttpStatus.CREATED);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: projectData.idNav,
          title: projectData.title,
          pending: projectData.pending,
          status: projectData.status,
          users: expect.arrayContaining([
            expect.objectContaining({
              id: userData2.idNav,
              name: userData2.name
            })
          ])
        })
      );
    });

    it('should throw an error when project is not found', async () => {
      const INVALID_PROJECT_ID = randomUUID();
      const INVALID_USER_ID = randomUUID();
      const response = await request(app.getHttpServer())
        .post('/projects/users')
        .set('Authorization', token)
        .send({
          projectId: INVALID_PROJECT_ID,
          userIds: [INVALID_USER_ID]
        });

      expect(response.status).toBe(HttpStatus.NOT_FOUND);
      expect(response.body).toEqual({
        message: `Project with id = ${INVALID_PROJECT_ID} not found`,
        error: 'Not Found',
        statusCode: 404
      });
    });
  });
});
