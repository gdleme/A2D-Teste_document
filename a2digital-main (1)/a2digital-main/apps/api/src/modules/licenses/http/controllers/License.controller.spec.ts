import { randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import {
  type Company,
  type Institution,
  type License,
  Roles,
  type User,
  UserTypes
} from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';

describe('LicenseController', () => {
  let token: string;
  let userData: User;
  let companyData: Company;
  let institution: Institution;
  let license: License;

  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
      providers: []
    }).compile();

    app = appModule.createNestApplication();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);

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
        type: UserTypes.A2,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    institution = await prismaService.institution.create({ data: { title: faker.word.words(10) } });
    license = await prismaService.license.create({
      data: {
        title: faker.word.words(10),
        phase: faker.word.words(10),
        institutionId: institution.id,
        daysBeforeNotification: [180]
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    jest.clearAllMocks();

    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });

    await prismaService.license.deleteMany();

    await prismaService.institution.deleteMany({ where: { id: { in: [institution.id] } } });
  });

  describe('CreateCase', () => {
    const LICENSE_TYPE_TITLE = faker.word.words(10);

    it('should create a new License and return a status of CREATED', async () => {
      const response = await request(app.getHttpServer())
        .post('/license-types')
        .send({
          title: LICENSE_TYPE_TITLE,
          phase: faker.word.words(20),
          daysBeforeNotification: [90],
          institution: { id: institution.idNav }
        })
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.CREATED);
    });

    it('should return a status of CONFLICT when trying to create a duplicate License', async () => {
      const response = await request(app.getHttpServer())
        .post('/license-types')
        .send({
          title: LICENSE_TYPE_TITLE,
          phase: faker.word.words(15),
          daysBeforeNotification: [90],
          institution: { id: institution.idNav }
        })
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.CONFLICT);
      expect(response.body.message).toBe(
        `License with title = ${LICENSE_TYPE_TITLE} already exists`
      );
    });
  });

  describe('FindAllCase', () => {
    it('should retrieve a paginated list of Licenses with the correct structure and data', async () => {
      const response = await request(app.getHttpServer())
        .get('/license-types?page=1&per=2')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.data).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: license.idNav,
            title: license.title,
            phase: license.phase,
            days_before_notification: license.daysBeforeNotification,
            institution: {
              id: institution.idNav,
              title: institution.title
            },
            created_at: expect.any(String),
            updated_at: expect.any(String)
          })
        ])
      );
      expect(response.body.count).toEqual(2);
    });

    it('should retrieve a paginated list of Licenses filtered by title', async () => {
      const response = await request(app.getHttpServer())
        .get(`/license-types?page=1&per=1&title=${license.title}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.data).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: license.idNav,
            title: license.title,
            phase: license.phase,
            days_before_notification: license.daysBeforeNotification,
            institution: {
              id: institution.idNav,
              title: institution.title
            },
            created_at: expect.any(String),
            updated_at: expect.any(String)
          })
        ])
      );
      expect(response.body.count).toEqual(1);
    });
  });

  describe('FindOneCase', () => {
    it('should retrieve a single License by ID with the correct structure and data', async () => {
      const response = await request(app.getHttpServer())
        .get(`/license-types/${license.idNav}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: license.idNav,
          title: license.title,
          phase: license.phase,
          days_before_notification: license.daysBeforeNotification,
          institution: {
            id: institution.idNav,
            title: institution.title
          },
          created_at: expect.any(String),
          updated_at: expect.any(String)
        })
      );
    });

    it('should return 404 if the License ID does not exist', async () => {
      const LICENSE_TYPE_ID = randomUUID();

      const response = await request(app.getHttpServer())
        .get(`/license-types/${LICENSE_TYPE_ID}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(`License id = ${LICENSE_TYPE_ID} not found`);
    });
  });

  describe('UpdateCase', () => {
    it('should update an existing License and return the updated data', async () => {
      const response = await request(app.getHttpServer())
        .put(`/license-types/${license.idNav}`)
        .set('Authorization', token)
        .send({ title: 'Updated License' });

      const updateLicense = await prismaService.license.findFirst({ where: { id: license.id } });

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(updateLicense.title).toBe('Updated License');
    });

    it('should return 404 if the License ID does not exist', async () => {
      const LICENSE_TYPE_ID = randomUUID();

      const response = await request(app.getHttpServer())
        .put(`/license-types/${LICENSE_TYPE_ID}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(`License id = ${LICENSE_TYPE_ID} not found`);
    });
  });

  describe('DeleteCase', () => {
    it('should delete an existing License and return no content', async () => {
      const createInstitution = await prismaService.institution.create({
        data: { title: faker.word.words(10) }
      });

      const createLicense = await prismaService.license.create({
        data: {
          title: 'New Licensete',
          phase: 'New Phase',
          daysBeforeNotification: [90],
          institutionId: createInstitution.id
        }
      });

      const response = await request(app.getHttpServer())
        .delete(`/license-types/${createLicense.idNav}`)
        .set('Authorization', token);

      await prismaService.institution.delete({ where: { id: createInstitution.id } });

      expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
    });

    it('should return 404 if the License ID does not exist', async () => {
      const LICENSE_TYPE_ID = randomUUID();

      const response = await request(app.getHttpServer())
        .delete(`/license-types/${LICENSE_TYPE_ID}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(`License id = ${LICENSE_TYPE_ID} not found`);
    });
  });
});
