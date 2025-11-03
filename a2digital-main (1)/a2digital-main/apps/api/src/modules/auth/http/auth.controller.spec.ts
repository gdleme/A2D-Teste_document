/* eslint-disable camelcase */
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { type Company, Roles, type User, UserTypes } from 'database';
import { MailService } from 'mail';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';
import type { IAuthenticateResponseDTO } from '../dtos';

jest.mock('../../../../../../packages/mail/src/MailService.ts');

describe('AuthController', () => {
  let app: INestApplication;
  let prismaService: PrismaService;
  let userData: User;
  let companyData: Company;

  const mockMailService = {
    send: jest.fn()
  };

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    })
      .overrideProvider(MailService) // Substituir o provedor MailService
      .useValue(mockMailService) // Usar o mock em vez da instância real
      .compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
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

  describe('login', () => {
    it('should be possible to login and return a token', async () => {
      mockMailService.send.mockResolvedValue([
        {
          email: userData.email,
          status: 'sent',
          _id: 'mocked-id',
          reject_reason: '',
          queued_reason: null
        }
      ]);

      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: userData.email });

      expect(response.statusCode).toBe(HttpStatus.OK);
    });

    it('should not be possible to log in for a user with a non-existent email', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'non-existing-email' });

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual('User with email = non-existing-email not found');
    });
  });

  describe('authenticate', () => {
    it('should be possible to authenticate to the system with a valid token', async () => {
      await request(app.getHttpServer()).post('/auth/login').send({ email: userData.email });

      const user = await prismaService.user.findUnique({
        where: { id: userData.id }
      });

      const response = await request(app.getHttpServer())
        .get('/auth/authenticate')
        .query({ token: `Bearer ${user.magicHash}` });

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toHaveProperty('type');
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('expires_at');
      expect(response.body).toHaveProperty('refresh_token');
      expect(response.body.type).toBe('Bearer');
    });

    it('should not be possible to authenticate to the system with an invalid token', async () => {
      const response = await request(app.getHttpServer())
        .get('/auth/authenticate')
        .query({ token: 'invalid-token' });

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('Invalid token');
    });

    it('should not be possible to authenticate to the system with a malformed token', async () => {
      const response = await request(app.getHttpServer())
        .get('/auth/authenticate')
        .query({ token: 'Bearer invalid-token' });

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('Error decoding token: jwt malformed');
    });
  });

  describe('disconnect', () => {
    let user: User;

    beforeAll(async () => {
      await request(app.getHttpServer()).post('/auth/login').send({ email: userData.email });

      user = await prismaService.user.findUnique({
        where: { id: userData.id }
      });

      await request(app.getHttpServer())
        .get('/auth/authenticate')
        .query({ token: `Bearer ${user.magicHash}` });

      user = await prismaService.user.findUnique({
        where: { id: userData.id }
      });
    });

    it('should be able disconnect user', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/disconnect')
        .set('Authorization', `Bearer ${user.magicHash}`)
        .send({ token: user.magicHash });

      const userDisconnected = await prismaService.user.findUnique({
        where: {
          id: userData.id
        }
      });

      expect(response.body.message).toBe('user disconnected');
      expect(userDisconnected.magicHash).toBe(null);
      expect(userDisconnected.magicExpiration).toBe(null);
    });

    it('should not be possible disconnect an non-existing user', async () => {
      let anyUser = await prismaService.user.create({
        data: {
          email: 'anyUser123@example.com',
          name: 'anyUser',
          role: 'COWORKER',
          type: 'CUSTOMER',
          companyId: companyData.id
        }
      });

      await request(app.getHttpServer()).post('/auth/login').send({ email: anyUser.email });

      anyUser = await prismaService.user.findUnique({
        where: { id: anyUser.id }
      });

      await request(app.getHttpServer())
        .get('/auth/authenticate')
        .query({ token: `Bearer ${anyUser.magicHash}` });

      anyUser = await prismaService.user.findUnique({
        where: { id: anyUser.id }
      });

      await prismaService.user.delete({
        where: {
          id: anyUser.id
        }
      });

      const response = await request(app.getHttpServer())
        .post('/auth/disconnect')
        .set('Authorization', `Bearer ${anyUser.magicHash}`)
        .send({ token: anyUser.magicHash });

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual(`User with id = ${anyUser.idNav} not found`);
    });

    it('should not be possible disconnect an user with invalid token', async () => {
      let otherUser = await prismaService.user.create({
        data: {
          email: 'otherUser456@example.com',
          name: 'anyUser',
          role: 'COWORKER',
          type: 'CUSTOMER',
          companyId: companyData.id
        }
      });

      await request(app.getHttpServer()).post('/auth/login').send({ email: otherUser.email });

      otherUser = await prismaService.user.findUnique({
        where: { id: otherUser.id }
      });

      await request(app.getHttpServer())
        .get('/auth/authenticate')
        .query({ token: `Bearer ${otherUser.magicHash}` });

      otherUser = await prismaService.user.findUnique({
        where: { id: otherUser.id }
      });

      const response = await request(app.getHttpServer())
        .post('/auth/disconnect')
        .set('Authorization', `Bearer ${user.magicHash}`)
        .send({ token: otherUser.magicHash });

      await prismaService.user.delete({
        where: {
          id: otherUser.id
        }
      });

      expect(response.statusCode).toBe(HttpStatus.CONFLICT);
      expect(response.body.message).toEqual('Invalid token');
    });
  });

  describe('refresh', () => {
    let user: User;
    let userAuthenticated: IAuthenticateResponseDTO;

    beforeAll(async () => {
      await request(app.getHttpServer()).post('/auth/login').send({ email: userData.email });

      user = await prismaService.user.findUnique({
        where: { id: userData.id }
      });

      userAuthenticated = (
        await request(app.getHttpServer())
          .get('/auth/authenticate')
          .query({ token: `Bearer ${user.magicHash}` })
      ).body;

      user = await prismaService.user.findUnique({
        where: { id: userData.id }
      });
    });

    it('should return user if token verification is successful', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/refresh')
        .set('Authorization', `Bearer ${user.magicHash}`)
        .send(userAuthenticated);

      expect(response.body.token).toBeDefined();
    });

    it('should throw NotFoundException if no refresh token provided', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/refresh')
        .set('Authorization', `Bearer ${user.magicHash}`)
        .send({});

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual('User not found');
    });

    it('should throw NotFoundException if user not found for the given email', async () => {
      let anyUser = await prismaService.user.create({
        data: {
          email: 'any_user123@email.com',
          name: 'any User',
          role: 'COWORKER',
          type: 'CUSTOMER',
          companyId: companyData.id
        }
      });

      await request(app.getHttpServer()).post('/auth/login').send({ email: userData.email });

      anyUser = await prismaService.user.findUnique({
        where: { id: anyUser.id }
      });

      const anyUserAuthenticated = (
        await request(app.getHttpServer())
          .get('/auth/authenticate')
          .query({ token: `Bearer ${anyUser.magicHash}` })
      ).body;

      anyUser = await prismaService.user.findUnique({
        where: { id: anyUser.id }
      });

      await prismaService.user.delete({
        where: {
          id: anyUser.id
        }
      });

      const response = await request(app.getHttpServer())
        .post('/auth/refresh')
        .set('Authorization', `Bearer ${anyUser.magicHash}`)
        .send(anyUserAuthenticated);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toEqual('User not found');
    });
  });
});
