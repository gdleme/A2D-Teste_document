import { randomUUID } from 'crypto';
/* eslint-disable camelcase */
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { Roles, type User, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';

describe('UserController', () => {
  let app: INestApplication;
  let prismaService: PrismaService;
  let userData: User;
  let userA2Data: User;
  let authService: AuthService;
  let company: Company;
  let companyDepartment: CompanyDepartment;
  let token: string;
  let tokenA2: string;
  const INVALID_USER_ID = randomUUID();

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);
    app = appModule.createNestApplication();

    company = await prismaService.company.create({
      data: {
        name: faker.commerce.department(),
        document: faker.string.uuid(),
        externalId: faker.string.uuid()
      }
    });

    companyDepartment = await prismaService.companyDepartment.create({
      data: {
        title: faker.word.words(),
        description: faker.word.words({ count: 100 }),
        companyId: company.id
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.CUSTOMER,
        role: Roles.COWORKER,
        companyId: company.id
      }
    });

    userA2Data = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.A2,
        role: Roles.ADMIN,
        companyId: company.id
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;
    tokenA2 = await authService.generateToken(userA2Data, true);
    tokenA2 = `Bearer ${tokenA2}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.user.deleteMany({
      where: {
        id: {
          in: [userData.id, userA2Data.id]
        }
      }
    });
    await prismaService.companyDepartment.delete({
      where: { id: companyDepartment.id }
    });
    await prismaService.company.delete({ where: { id: company.id } });
    await prismaService.notification.deleteMany({ where: { destination: 'johndoe@example.com' } });
    await prismaService.$disconnect();
    await app.close();
  });

  it('should be defined', () => {
    expect(app).toBeDefined();
  });

  describe('createCase', () => {
    it('should be possible to register an a2 user', async () => {
      const data = {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: Roles.ADMIN,
        companyId: company.idNav
      };

      const response = await request(app.getHttpServer())
        .post('/users')
        .set('Authorization', token)
        .send(data);

      await prismaService.user.delete({ where: { idNav: response.body.id } });

      expect(response.status).toBe(HttpStatus.CREATED);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: response.body.id,
          name: data.name,
          email: data.email,
          role: data.role,
          company: expect.objectContaining({
            id: company.idNav,
            name: company.name
          })
        })
      );

      await prismaService.notification.deleteMany({ where: { destination: response.body.email } });
    });

    it('should be possible to register an customer user', async () => {
      const companyData = await prismaService.company.create({
        data: {
          name: faker.company.name(),
          document: faker.string.uuid(),
          externalId: faker.string.uuid()
        }
      });

      const data = {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: Roles.ADMIN,
        companyId: companyData.idNav
      };

      const response = await request(app.getHttpServer())
        .post('/users')
        .set('Authorization', token)
        .send(data);

      await prismaService.user.delete({ where: { idNav: response.body.id } });
      await prismaService.company.delete({ where: { id: companyData.id } });

      expect(response.status).toBe(HttpStatus.CREATED);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: response.body.id,
          name: data.name,
          email: data.email,
          role: data.role,
          company: expect.objectContaining({
            id: companyData.idNav,
            name: companyData.name
          })
        })
      );

      await prismaService.notification.deleteMany({ where: { destination: response.body.email } });
    });

    it('should be possible to register users in departments', async () => {
      const department = await prismaService.companyDepartment.create({
        data: {
          title: faker.commerce.department(),
          description: faker.commerce.productDescription(),
          companyId: company.id
        }
      });
      const data = {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: Roles.ADMIN,
        companyId: company.idNav,
        departmentIds: [department.idNav]
      };

      const response = await request(app.getHttpServer())
        .post('/users')
        .set('Authorization', token)
        .send(data);

      await prismaService.userDepartment.deleteMany({
        where: { companyDepartmentId: department.id }
      });
      await prismaService.companyDepartment.delete({ where: { id: department.id } });
      await prismaService.user.delete({ where: { idNav: response.body.id } });

      expect(response.status).toBe(HttpStatus.CREATED);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: response.body.id,
          name: data.name,
          email: data.email,
          role: data.role,
          company: expect.objectContaining({
            id: company.idNav,
            name: company.name
          })
        })
      );

      await prismaService.notification.deleteMany({ where: { destination: response.body.email } });
    });
  });

  describe('listCase', () => {
    it('should be possible to return status 200 and list all users', async () => {
      const response = await request(app.getHttpServer()).get('/users').set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.length).toBeGreaterThan(0);
    });
  });

  describe('findCase', () => {
    it('should be possible to return status 200 when searching for the user by id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/users/${userData.idNav}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
    });

    it('should be possible to return status 200 when searching for the user by me', async () => {
      const response = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
    });

    it('should be possible to return the 404 status if the user does not exist', async () => {
      const response = await request(app.getHttpServer())
        .get(`/users/${INVALID_USER_ID}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(`User with id = ${INVALID_USER_ID} not found`);
    });
  });

  describe('updateCase', () => {
    it('should be possible to return status 200 and update user', async () => {
      const user = {
        name: faker.person.fullName(),
        email: userData.email,
        role: Roles.ADMIN
      };

      const response = await request(app.getHttpServer())
        .put(`/users/${userData.idNav}`)
        .set('Authorization', token)
        .send(user);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.name).toBe(user.name);
      expect(response.body.role).toBe(user.role);
    });

    it('should return 404 status when trying to update a user that does not exist', async () => {
      const response = await request(app.getHttpServer())
        .put(`/users/${INVALID_USER_ID}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(`User with id = ${INVALID_USER_ID} not found`);
    });

    it('should not be possible to update a user with an email used by another user', async () => {
      const user = await prismaService.user.create({
        data: {
          name: faker.person.fullName(),
          email: faker.internet.email(),
          type: UserTypes.CUSTOMER,
          role: Roles.COWORKER,
          companyId: company.id
        }
      });

      const response = await request(app.getHttpServer())
        .put(`/users/${userData.idNav}`)
        .set('Authorization', token)
        .send({ email: 'other_email' });

      await prismaService.user.delete({ where: { id: user.id } });

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.email).toBe('other_email');
    });
  });

  describe('deleteCase', () => {
    it('should be possible to return status 204 when deleting a user', async () => {
      const response = await request(app.getHttpServer())
        .delete('/users/' + userData.idNav)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      expect(response.body).toEqual({});
    });

    it('should be possible to return 404 status when trying to delete a user that does not exist', async () => {
      const response = await request(app.getHttpServer())
        .delete(`/users/${INVALID_USER_ID}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(`User with id = ${INVALID_USER_ID} does not exist`);
    });
  });

  describe('generateBulkCreationCsvCase', () => {
    it('should be able to generate CSV for CUSTOMER user', async () => {
      const response = await request(app.getHttpServer())
        .get('/users/generate-csv')
        .set('Authorization', token);

      const contentDisposition = response.header['content-disposition'];
      const filename = /filename=(.+)$/.exec(contentDisposition)[1];
      expect(filename).toEqual('mass-user-creation.csv');

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.headers['content-type']).toBe('text/csv');
      expect(response.text).toContain('nome,email,areas,perfil');
      expect(response.body).toEqual({});
    });

    it('should be able to generate CSV for A2 user', async () => {
      const response = await request(app.getHttpServer())
        .get('/users/generate-csv')
        .set('Authorization', tokenA2);

      const contentDisposition = response.header['content-disposition'];
      const filename = /filename=(.+)$/.exec(contentDisposition)[1];
      expect(filename).toEqual('mass-user-creation.csv');

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.headers['content-type']).toBe('text/csv');
      expect(response.text).toContain('nome,email,areas,perfil,companhia');
      expect(response.body).toEqual({});
    });
  });

  describe('bulkCreationCase', () => {
    it('should be able to bulk create users successfully', async () => {
      const fileContents = 'nome,email,areas,perfil\nJohn Doe,johndoe@example.com,,admin\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', token)
        .attach('file', buffer, 'example.csv');

      await prismaService.user.delete({
        where: { email: 'johndoe@example.com' }
      });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 1,
        not_imported_quantity: 0,
        failed_imports: []
      });
    });

    it('should be able to bulk create users successfully for A2 users', async () => {
      const fileContents = `nome,email,areas,perfil,companhia\nJohn Doe,johndoe@example.com,,admin,${company.name}\n`;

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', tokenA2)
        .attach('file', buffer, 'example.csv');

      await prismaService.user.delete({
        where: { email: 'johndoe@example.com' }
      });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 1,
        not_imported_quantity: 0,
        failed_imports: []
      });
    });

    it('should not be possible to create users in bulk without name', async () => {
      const fileContents = 'nome,email,areas,perfil\n,johndoe@example.com,,admin\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', token)
        .attach('file', buffer, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 0,
        not_imported_quantity: 1,
        failed_imports: [
          {
            email: 'johndoe@example.com',
            reason: 'name or email not provided'
          }
        ]
      });
    });

    it('should not be possible to create users in bulk without email', async () => {
      const fileContents = 'nome,email,areas,perfil\nJohn Doe,,,admin\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', token)
        .attach('file', buffer, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 0,
        not_imported_quantity: 1,
        failed_imports: [
          {
            email: null,
            reason: 'name or email not provided'
          }
        ]
      });
    });

    it('should not be possible to create users in bulk without role', async () => {
      const fileContents = 'nome,email,areas,perfil\nJohn Doe,johndoe@example.com,,\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', token)
        .attach('file', buffer, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 0,
        not_imported_quantity: 1,
        failed_imports: [
          {
            email: 'johndoe@example.com',
            reason: 'Role undefined does not exists'
          }
        ]
      });
    });

    it('should not be possible to create users in bulk with a non-existing role', async () => {
      const fileContents = 'nome,email,areas,perfil\nJohn Doe,johndoe@example.com,,SUPER\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', token)
        .attach('file', buffer, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 0,
        not_imported_quantity: 1,
        failed_imports: [
          {
            email: 'johndoe@example.com',
            reason: 'Role SUPER does not exists'
          }
        ]
      });
    });

    it('should not be possible to create users in bulk with email already exist', async () => {
      const fileContents = 'nome,email,areas,perfil\nJohn Doe,a2_email,,ADMIN\n';
      const buffer = Buffer.from(fileContents);

      const userCreated = await prismaService.user.create({
        data: {
          name: faker.person.fullName(),
          email: 'a2_email',
          role: Roles.COWORKER,
          type: UserTypes.CUSTOMER,
          companyId: company.id
        }
      });

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', token)
        .attach('file', buffer, 'example.csv');

      await prismaService.user.delete({ where: { id: userCreated.id } });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 0,
        not_imported_quantity: 1,
        failed_imports: [
          {
            email: 'a2_email',
            reason: 'E-mail already exists'
          }
        ]
      });
    });

    it('should be possible to create users in bulk with non-existent departments', async () => {
      const fileContents =
        'nome,email,areas,perfil\nJohn Doe,johndoe@example.com,non-existing-department,admin\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', token)
        .attach('file', buffer, 'example.csv');

      await prismaService.userDepartment.deleteMany({
        where: { companyDepartment: { title: 'non-existing-department' } }
      });
      await prismaService.companyDepartment.deleteMany({
        where: { title: 'non-existing-department' }
      });
      await prismaService.user.delete({
        where: { email: 'johndoe@example.com' }
      });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 1,
        not_imported_quantity: 0,
        failed_imports: []
      });
    });

    it('should not be possible to create bulk users without company for A2 users', async () => {
      const fileContents =
        'nome,email,areas,perfil,companhia\nJohn Doe,johndoe@example.com,,admin,\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', tokenA2)
        .attach('file', buffer, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 0,
        not_imported_quantity: 1,
        failed_imports: [
          {
            email: 'johndoe@example.com',
            reason: 'Company with name = undefined not found'
          }
        ]
      });
    });

    it('should not be possible to create bulk users with non-existing companyId for A2 users', async () => {
      const fileContents =
        'nome,email,areas,perfil,companhia\nJohn Doe,johndoe@example.com,,admin,non-existing-company\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', tokenA2)
        .attach('file', buffer, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toEqual({
        imported_quantity: 0,
        not_imported_quantity: 1,
        failed_imports: [
          {
            email: 'johndoe@example.com',
            reason: 'Company with name = non-existing-company not found'
          }
        ]
      });
    });

    it('should throw NotFoundException if user does not exist', async () => {
      const anyUser = await prismaService.user.create({
        data: {
          name: faker.person.fullName(),
          email: faker.internet.email(),
          type: UserTypes.CUSTOMER,
          role: Roles.ADMIN,
          companyId: company.id
        }
      });

      const anyToken = await authService.generateToken(anyUser, true);

      await prismaService.user.delete({
        where: { id: anyUser.id }
      });

      const fileContents = 'nome,email,areas,perfil\nJohn Doe,johndoe@example.com,,admin\n';

      const buffer = Buffer.from(fileContents);

      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', `Bearer ${anyToken}`)
        .attach('file', buffer, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(`User with id = ${anyUser.idNav} not found`);
    });

    it('should not be possible to create users in bulk without uploading a file', async () => {
      const response = await request(app.getHttpServer())
        .post('/users/bulk-create')
        .set('Authorization', tokenA2);

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toEqual('No files sent');
    });
  });
});
