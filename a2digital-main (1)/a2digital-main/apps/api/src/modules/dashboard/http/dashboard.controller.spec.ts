/* eslint-disable camelcase */
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { ProjectStatus, TaskStatuses, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Project } from 'src/modules/projects/entities/Project';
import type { UserProject } from 'src/modules/projects/entities/UserProject';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import type { Task } from 'src/modules/tasks/entities/Task';
import type { User } from 'src/modules/users/entities/User.entity';
import { ERoles } from 'src/modules/users/enums/roles.enum';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';

describe('DashboardController', () => {
  let tokenA2: string;
  let tokenCustomer: string;
  let tokenCustomer2: string;
  let userA2Data: User;
  let taskData1: Task;
  let taskData2: Task;
  let taskData3: Task;
  let userCustomerData: User;
  let userCustomerData2: User;
  let companyData: Company;
  let projectData: Project;
  let scopeData: Scope;
  let userProjectData: UserProject;
  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();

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

    userA2Data = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.A2,
        role: ERoles.ADMINISTRADOR,
        companyId: companyData.id
      }
    });

    userCustomerData = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.CUSTOMER,
        role: ERoles.ADMINISTRADOR,
        companyId: companyData.id
      }
    });

    userCustomerData2 = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.CUSTOMER,
        role: ERoles.COLABORADOR,
        companyId: companyData.id
      }
    });

    projectData = await prismaService.project.create({
      data: {
        title: faker.commerce.product(),
        externalId: faker.string.uuid(),
        pending: true,
        status: ProjectStatus.OPENING,
        companyId: companyData.id,
        comercialTicketNumber: faker.string.uuid()
      }
    });

    scopeData = await prismaService.scope.create({
      data: {
        title: faker.commerce.product(),
        externalId: faker.string.uuid(),
        projectId: projectData.id
      }
    });

    taskData1 = await prismaService.task.create({
      data: {
        description: faker.commerce.productDescription(),
        externalId: faker.string.uuid(),
        status: TaskStatuses.OPEN,
        scopeId: scopeData.id
      }
    });

    taskData2 = await prismaService.task.create({
      data: {
        description: faker.commerce.productDescription(),
        externalId: faker.string.uuid(),
        status: TaskStatuses.IN_PROGRESS,
        scopeId: scopeData.id
      }
    });

    taskData3 = await prismaService.task.create({
      data: {
        description: faker.commerce.productDescription(),
        externalId: faker.string.uuid(),
        status: TaskStatuses.CLOSED,
        scopeId: scopeData.id
      }
    });

    userProjectData = await prismaService.userProject.create({
      data: {
        projectId: projectData.id,
        userId: userCustomerData.id
      }
    });

    tokenA2 = await authService.generateToken(userA2Data, true);
    tokenA2 = `Bearer ${tokenA2}`;
    tokenCustomer = await authService.generateToken(userCustomerData, true);
    tokenCustomer = `Bearer ${tokenCustomer}`;
    tokenCustomer2 = await authService.generateToken(userCustomerData2, true);
    tokenCustomer2 = `Bearer ${tokenCustomer2}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.task.deleteMany({
      where: { id: { in: [taskData1.id, taskData2.id, taskData3.id] } }
    });
    await prismaService.scope.delete({ where: { id: scopeData.id } });
    await prismaService.userProject.delete({ where: { id: userProjectData.id } });
    await prismaService.project.delete({ where: { id: projectData.id } });
    await prismaService.user.delete({ where: { id: userA2Data.id } });
    await prismaService.user.delete({ where: { id: userCustomerData.id } });
    await prismaService.user.delete({ where: { id: userCustomerData2.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  describe('findAllA2Case', () => {
    it('should return data from the A2 dashboard', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/a2')
        .set('Authorization', tokenA2);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.users).toBeGreaterThan(0);
      expect(response.body.projects).toBeGreaterThan(0);
      expect(response.body.task.inProgress).toBeGreaterThan(0);
      expect(response.body.task.completed).toBeGreaterThan(0);
      expect(response.body.task.open).toBeGreaterThan(0);
    });

    it('should not return data to CUSTOMER users', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/a2')
        .set('Authorization', tokenCustomer);

      expect(response.body.statusCode).toBe(HttpStatus.UNAUTHORIZED);
      expect(response.body.message).toBe('Access denied');
    });

    it('should not be possible to access the dashboard with an invalid token', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/a2')
        .set('Authorization', 'invalid-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('Invalid bearer token');
    });

    it('should not be possible to access the dashboard with a malformed token', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/a2')
        .set('Authorization', 'Bearer invalid-token');

      expect(response.statusCode).toBe(HttpStatus.UNAUTHORIZED);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('jwt malformed');
    });
  });

  describe('findDashboardCustomerCase', () => {
    it('should return data from the Customer dashboard with projects', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/customer')
        .set('Authorization', tokenCustomer);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.company).toStrictEqual({
        id: companyData.idNav,
        name: companyData.name,
        external_id: companyData.externalId
      });
      expect(response.body.projects).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: projectData.idNav,
            title: projectData.title
          })
        ])
      );
      expect(response.body.tasks).toStrictEqual(
        expect.objectContaining({
          open_tasks: 1,
          in_progress_tasks: 1,
          closed_tasks: 1
        })
      );
      expect(response.body.project_statuses).toStrictEqual(
        expect.objectContaining({
          open: 1,
          in_progress: 1,
          closed: 0,
          canceled: 0,
          suspended: 0
        })
      );
    });

    it('should return data from the Customer dashboard without projects', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/customer')
        .set('Authorization', tokenCustomer2);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.company).toStrictEqual({
        id: companyData.idNav,
        name: companyData.name,
        external_id: companyData.externalId
      });
      expect(response.body.projects).toHaveLength(0);
      expect(response.body.tasks).toStrictEqual(
        expect.objectContaining({
          open_tasks: 1,
          in_progress_tasks: 1,
          closed_tasks: 1
        })
      );
      expect(response.body.project_statuses).toStrictEqual(
        expect.objectContaining({
          open: 0,
          in_progress: 0,
          closed: 0,
          canceled: 0,
          suspended: 0
        })
      );
    });

    it('should return data from the Customer dashboard for a2 users', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/customer')
        .query({ companyId: companyData.idNav })
        .set('Authorization', tokenA2);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.company).toStrictEqual({
        id: companyData.idNav,
        name: companyData.name,
        external_id: companyData.externalId
      });
      expect(response.body.projects).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: projectData.idNav,
            title: projectData.title
          })
        ])
      );
      expect(response.body.tasks).toStrictEqual(
        expect.objectContaining({
          open_tasks: 1,
          in_progress_tasks: 1,
          closed_tasks: 1
        })
      );
    });

    it('should not be possible to access the dashboard with an invalid token', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/customer')
        .query({ companyId: companyData.idNav })
        .set('Authorization', 'invalid-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('Invalid bearer token');
    });

    it('should not be possible to access the dashboard with a malformed token', async () => {
      const response = await request(app.getHttpServer())
        .get('/dashboard/customer')
        .query({ companyId: companyData.idNav })
        .set('Authorization', 'Bearer invalid-token');

      expect(response.statusCode).toBe(HttpStatus.UNAUTHORIZED);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('jwt malformed');
    });
  });
});
