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

describe('CompanyController', () => {
  let tokenA2: string;
  let tokenCustomer: string;
  let userA2Data: User;
  let userCustomerData: User;
  let companyData: Company;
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
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    userCustomerData = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.CUSTOMER,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    tokenA2 = await authService.generateToken(userA2Data, true);
    tokenA2 = `Bearer ${tokenA2}`;
    tokenCustomer = await authService.generateToken(userCustomerData, true);
    tokenCustomer = `Bearer ${tokenCustomer}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.user.delete({ where: { id: userA2Data.id } });
    await prismaService.user.delete({ where: { id: userCustomerData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  describe('findAllCase', () => {
    it('should return all companies for A2 users', async () => {
      const response = await request(app.getHttpServer())
        .get('/companies')
        .set('Authorization', tokenA2);

      expect(response.statusCode).toBe(HttpStatus.OK);
    });

    it('should not return all companies for CUSTOMER users', async () => {
      const response = await request(app.getHttpServer())
        .get('/companies')
        .set('Authorization', tokenCustomer);

      expect(response.body.statusCode).toBe(HttpStatus.UNAUTHORIZED);
      expect(response.body.message).toBe('Access denied');
    });
  });
});
