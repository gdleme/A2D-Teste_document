import { randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { Roles, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';
import type { Company } from '../../entities/Company.entity';
import type { CompanyDepartment } from '../../entities/CompanyDepartment.entity';

describe('CompanyDepartmentController', () => {
  let token: string;
  let userData: User;
  let companyData: Company;
  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;
  let companyDepartmentData: CompanyDepartment;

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

    companyDepartmentData = await prismaService.companyDepartment.create({
      data: {
        title: faker.commerce.department(),
        description: faker.commerce.productDescription(),
        companyId: companyData.id
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.A2,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.user.delete({ where: { id: userData.id } });

    await prismaService.companyDepartment.deleteMany({
      where: { id: companyDepartmentData.id }
    });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  describe('createCase', () => {
    it('should be possible to return status 201 when registering a department via a2 user', async () => {
      const data = {
        title: faker.commerce.department(),
        companyId: companyData.idNav,
        description: faker.commerce.productDescription()
      };

      const response = await request(app.getHttpServer())
        .post('/companies/departments')
        .set('Authorization', token)
        .send(data);

      await prismaService.companyDepartment.delete({
        where: { idNav: response.body.id }
      });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body.title).toBe(data.title);
      expect(response.body.description).toBe(data.description);
      expect(response.body.company.id).toBe(data.companyId);
    });

    it('should be possible to return status 201 when registering a department via a2 user', async () => {
      const userCustomerData = await prismaService.user.create({
        data: {
          name: faker.person.fullName(),
          email: faker.internet.email(),
          type: UserTypes.CUSTOMER,
          role: Roles.COWORKER,
          companyId: companyData.id
        }
      });
      const data = {
        title: faker.commerce.department(),
        description: faker.commerce.productDescription()
      };
      const tokenCustomer = await authService.generateToken(userCustomerData, true);

      const response = await request(app.getHttpServer())
        .post('/companies/departments')
        .set('Authorization', `Bearer ${tokenCustomer}`)
        .send(data);

      await prismaService.user.delete({ where: { id: userCustomerData.id } });
      await prismaService.companyDepartment.delete({
        where: { idNav: response.body.id }
      });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body.title).toBe(data.title);
      expect(response.body.description).toBe(data.description);
      expect(response.body.company.id).toBe(companyData.idNav);
    });

    it('should be possible to return 404 status if there is no company', async () => {
      const data = {
        title: faker.commerce.department(),
        description: faker.commerce.productDescription(),
        companyId: 'non_existing_companyId'
      };
      const response = await request(app.getHttpServer())
        .post('/companies/departments')
        .set('Authorization', token)
        .send(data);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(`Company with id = ${data.companyId} not found`);
    });
  });

  describe('findOneCase', () => {
    it('should return status 200 when searching for the company department by id', async () => {
      const response = await request(app.getHttpServer())
        .get('/companies/departments/' + companyDepartmentData.idNav)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: companyDepartmentData.idNav,
          title: companyDepartmentData.title,
          description: companyDepartmentData.description,
          company: expect.objectContaining({
            id: companyData.idNav,
            name: companyData.name,
            document: companyData.document
          })
        })
      );
    });
    it('should return status 404 if the company department does not exist', async () => {
      const INVALID_COMPANY_DEPARTMENT_ID = randomUUID();

      const response = await request(app.getHttpServer())
        .get(`/companies/departments/${INVALID_COMPANY_DEPARTMENT_ID}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(
        `Company Department with id = ${INVALID_COMPANY_DEPARTMENT_ID} not found`
      );
    });
  });

  describe('findAllCase', () => {
    it('should be possible to return status 200 to the list of all departments', async () => {
      const response = await request(app.getHttpServer())
        .get('/companies/departments')
        .set('Authorization', token);

      expect(response).toBeDefined();
      expect(response.status).toBe(HttpStatus.OK);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: companyDepartmentData.idNav,
            title: companyDepartmentData.title,
            description: companyDepartmentData.description
          })
        ])
      );
    });

    it('should be possible to return status 200 when searching departments by title', async () => {
      const response = await request(app.getHttpServer())
        .get('/companies/departments')
        .set('Authorization', token)
        .query({ title: companyDepartmentData.title });

      expect(response).toBeDefined();
      expect(response.status).toBe(HttpStatus.OK);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: companyDepartmentData.idNav,
            title: companyDepartmentData.title,
            description: companyDepartmentData.description
          })
        ])
      );
    });

    it('should be possible to return status 200 when listing all departments by companyId', async () => {
      const response = await request(app.getHttpServer())
        .get('/companies/departments')
        .set('Authorization', token)
        .query({ companyId: companyData.idNav });

      expect(response).toBeDefined();
      expect(response.status).toBe(HttpStatus.OK);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: companyDepartmentData.idNav,
            title: companyDepartmentData.title,
            description: companyDepartmentData.description
          })
        ])
      );
    });
  });

  describe('updateCase', () => {
    it('should be possible to return status 200 and update the company department', async () => {
      const data = {
        title: faker.commerce.department(),
        description: faker.commerce.productDescription()
      };
      const response = await request(app.getHttpServer())
        .put('/companies/departments/' + companyDepartmentData.idNav)
        .set('Authorization', token)
        .send(data);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.id).toBe(companyDepartmentData.idNav);
      expect(response.body.title).toBe(data.title);
      expect(response.body.description).toBe(data.description);
    });

    it('should return status 404 when trying to update a company department that does not exist', async () => {
      const INVALID_COMPANY_DEPARTMENT_ID = randomUUID();
      const data = {
        title: faker.commerce.department(),
        description: faker.commerce.productDescription()
      };
      const response = await request(app.getHttpServer())
        .put(`/companies/departments/${INVALID_COMPANY_DEPARTMENT_ID}`)
        .set('Authorization', token)
        .send(data);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(
        `Company Department with id = ${INVALID_COMPANY_DEPARTMENT_ID} not found`
      );
    });
  });

  describe('deleteCase', () => {
    it('should be possible to return status 204 when deleting a company department by id', async () => {
      const response = await request(app.getHttpServer())
        .delete('/companies/departments/' + companyDepartmentData.idNav)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      expect(response.body).toEqual({});
    });

    it('should be possible to return status 404 when trying to delete a company department that does not exist', async () => {
      const INVALID_COMPANY_DEPARTMENT_ID = randomUUID();

      const response = await request(app.getHttpServer())
        .delete(`/companies/departments/${INVALID_COMPANY_DEPARTMENT_ID}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(
        `Company Department with id = ${INVALID_COMPANY_DEPARTMENT_ID} not found`
      );
    });
  });
});
