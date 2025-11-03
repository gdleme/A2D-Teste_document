/* eslint-disable camelcase */
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { Roles, UserTypes } from 'database';
import { MailService } from 'mail';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';

describe('ContactController', () => {
  let userData: User;
  let token: string;
  let companyData: Company;
  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;

  const mockMailService = {
    send: jest.fn()
  };

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    })
      .overrideProvider(MailService)
      .useValue(mockMailService)
      .compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);
    app = appModule.createNestApplication();

    companyData = await prismaService.company.create({
      data: {
        document: faker.string.uuid(),
        externalId: faker.string.uuid(),
        name: faker.company.name()
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.CUSTOMER,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });
    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  afterAll(async () => {
    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  it('should able to send a contact email', async () => {
    const contactData = {
      name: 'John Doe',
      email: 'john@example.com',
      message: 'Hello, this is a test message'
    };

    const response = await request(app.getHttpServer())
      .post('/contact')
      .send(contactData)
      .set('Authorization', token);

    expect(response.statusCode).toBe(HttpStatus.OK);
    expect(mockMailService.send).toHaveBeenCalledWith(
      expect.objectContaining({
        text: expect.stringContaining(contactData.name),
        subject: 'Fale Conosco',
        to: expect.arrayContaining([
          {
            type: 'to',
            email: process.env.SUPPORT_TO_EMAIL
          }
        ])
      })
    );
  });

  it('should throw an error if sending the email fails', async () => {
    const contactData = {
      name: 'John Doe',
      email: 'john@example.com',
      message: 'Hello, this is a test message'
    };

    mockMailService.send.mockRejectedValue(new Error('Mail sending failed.'));

    const response = await request(app.getHttpServer())
      .post('/contact')
      .send(contactData)
      .set('Authorization', token);

    expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
    expect(response.body).toEqual({
      message: 'Mail sending failed.',
      error: 'Bad Request',
      statusCode: 400
    });
  });
});
