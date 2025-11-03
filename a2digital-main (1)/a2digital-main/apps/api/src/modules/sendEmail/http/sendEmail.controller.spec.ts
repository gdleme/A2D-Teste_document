import { faker } from '@faker-js/faker';
import { BadRequestException, HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { Roles, UserTypes } from 'database';
import { MailService } from 'mail';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';
import { SendEmailService } from '../services/sendEmail.service';
import type { SendEmailValidator } from '../validators/sendEmail.validator';

describe('SendEmailController', () => {
  const sendEmailData: SendEmailValidator = {
    name: 'John Doe',
    emailFrom: 'john.doe@example.com',
    emailTo: 'recipient@example.com',
    message: 'Hello, this is a test email!'
  };

  let token: string;
  let userData: User;
  let companyData: Company;

  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;
  let sendEmailService: SendEmailService;
  let mailServiceMock: jest.Mocked<MailService>;

  beforeAll(async () => {
    mailServiceMock = {
      send: jest.fn()
    } as jest.Mocked<MailService>;

    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    })
      .overrideProvider(MailService)
      .useValue(mailServiceMock)
      .compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);
    sendEmailService = appModule.get<SendEmailService>(SendEmailService);

    app = appModule.createNestApplication();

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

  beforeEach(() => {
    jest.clearAllMocks();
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

  it('should send email and return 200 OK', async () => {
    const sendEmailServiceSpy = jest.spyOn(sendEmailService, 'execute');

    const response = await request(app.getHttpServer())
      .post('/send-email')
      .send(sendEmailData)
      .set('Authorization', token);

    expect(response.statusCode).toBe(HttpStatus.OK);
    expect(sendEmailServiceSpy).toHaveBeenCalledWith(sendEmailData);
    expect(response.text).toBe('');
  });

  it('should not send email and return 400 Bad Request', async () => {
    const sendEmailServiceSpy = jest.spyOn(sendEmailService, 'execute');
    sendEmailServiceSpy.mockRejectedValue(new BadRequestException('Email sending failed'));

    const response = await request(app.getHttpServer())
      .post('/send-email')
      .send(sendEmailData)
      .set('Authorization', token);

    expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
    expect(response.body.message).toBe('Email sending failed');
  });

  it('should not return all price tables if an invalid token is provided', async () => {
    const response = await request(app.getHttpServer())
      .post('/send-email')
      .send(sendEmailData)
      .set('Authorization', 'non-existing-token');

    expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
    expect(response.body.message).toBe('Invalid bearer token');
  });
});
