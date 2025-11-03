import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { type Company, Roles, type User, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';
import type { Institution } from '../../entities/Institution.entity';

describe('InstitutionController', () => {
  let token: string;
  let userData: User;
  let companyData: Company;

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

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    jest.clearAllMocks();

    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.institution.deleteMany();
  });

  describe('FindAllCase', () => {
    let institutionOne: Institution;
    let institutionTwo: Institution;

    beforeEach(async () => {
      institutionOne = await prismaService.institution.create({
        data: { title: faker.word.words(10) }
      });
      institutionTwo = await prismaService.institution.create({
        data: { title: faker.word.words(10) }
      });
    });

    it('should retrieve a paginated list of institutions with the correct structure and data', async () => {
      const response = await request(app.getHttpServer())
        .get('/institutions?page=1&per=2')
        .set('Authorization', token);
      console.log(token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.data).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: institutionTwo.idNav,
            title: institutionTwo.title,
            created_at: expect.any(String),
            updated_at: expect.any(String)
          }),
          expect.objectContaining({
            id: institutionOne.idNav,
            title: institutionOne.title,
            created_at: expect.any(String),
            updated_at: expect.any(String)
          })
        ])
      );
      expect(response.body.count).toEqual(2);
    });

    it('should retrieve a paginated list of institutions filtered by title', async () => {
      const response = await request(app.getHttpServer())
        .get(`/institutions?page=1&per=1&title=${institutionTwo.title}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.data).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: institutionTwo.idNav,
            title: institutionTwo.title,
            created_at: expect.any(String),
            updated_at: expect.any(String)
          })
        ])
      );
      expect(response.body.count).toEqual(1);
    });
  });
});
