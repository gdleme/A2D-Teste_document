import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { type Notification, Roles, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';

describe('NotificationsController', () => {
  let token: string;
  let userData: User;
  let companyData: Company;
  let notificationData: Notification;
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
        name: 'any_name',
        document: 'any_document',
        externalId: 'any_external_id'
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: 'any_name_a2',
        email: 'any_a2@example.com',
        type: UserTypes.A2,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    notificationData = await prismaService.notification.create({
      data: {
        content: 'test',
        destination: userData.email,
        title: 'test',
        sent: false,
        viewed: false
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.notification.delete({ where: { id: notificationData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  describe('findAllCase', () => {
    it('should return all notifications for user', async () => {
      const response = await request(app.getHttpServer())
        .get('/notifications')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: notificationData.idNav,
            title: notificationData.title,
            content: notificationData.content,
            viewed: notificationData.viewed
          })
        ])
      );
    });

    it('should not return all notifications if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get('/notifications')
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });
});
