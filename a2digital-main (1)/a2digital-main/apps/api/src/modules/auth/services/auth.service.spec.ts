/* eslint-disable camelcase */
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import { Roles, UserTypes } from 'database';
import { MailService } from 'mail';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { ICreateUserRepositoryDTO } from 'src/modules/users/dto';
import type { User } from 'src/modules/users/entities/User.entity';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { FakeJwtService } from 'src/shared/jwt/services/FakeJwt.service';
import type { IAuthenticateResponseDTO } from '../dtos';
import { AuthService } from './auth.service';

const userData: ICreateUserRepositoryDTO = {
  email: 'example@gmail.com',
  name: 'John Doe',
  type: UserTypes.CUSTOMER,
  role: Roles.ADMIN,
  companyId: 1
};

describe('AuthService', () => {
  let fakeJwtService: FakeJwtService;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let fakeMailService: MailService;

  let user: User;

  let authService: AuthService;

  beforeAll(async () => {
    fakeJwtService = new FakeJwtService();
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeMailService = new MailService();

    authService = new AuthService(fakeJwtService, fakeUsersRepository, fakeMailService);

    user = await fakeUsersRepository.create(userData);
  });

  describe('login', () => {
    it('should be able log in', async () => {
      const sendMock = jest.spyOn(fakeMailService, 'send');
      sendMock.mockResolvedValue([
        {
          email: user.email,
          status: 'sent',
          _id: 'mocked-id',
          reject_reason: '',
          queued_reason: null
        }
      ]);

      const login = await authService.login(user.email);

      expect(login).toBeDefined();
    });

    it('should not be possible to log in with a non-existent email', async () => {
      expect.assertions(2);

      try {
        await authService.login('non-existing-email');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'User with email = non-existing-email not found');
      }
    });
  });

  describe('authenticateUser', () => {
    it('should be able authenticate', async () => {
      const token = await authService.login(user.email);
      const auth = await authService.authenticateUser(`Bearer ${token}`);

      expect(auth).toBeDefined();
      expect(auth.type).toBe('Bearer');
      expect(auth.token).toBeDefined();
      expect(auth.expires_at).toBeDefined();
      expect(auth.refresh_token).toBeDefined();
    });

    it('should not be able to authenticate with a token referring to a non-existing user', async () => {
      const nonExistingUserToken = fakeJwtService.sign({
        ...user,
        email: 'non-existing-email'
      });

      expect.assertions(2);

      try {
        await authService.authenticateUser(`Bearer ${nonExistingUserToken}`);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'User with email = non-existing-email not found');
      }
    });

    it('should not be able to authenticate with expired token', async () => {
      const expiredToken = fakeJwtService.generateExpiredToken(user, true);

      const auth = await authService.authenticateUser(`Bearer ${expiredToken}`);

      expect(auth).toBeDefined();
      expect(auth).toBe(null);
    });

    it('should not be able to authenticate with invalid token', async () => {
      expect.assertions(2);

      try {
        await authService.authenticateUser('invalid-token');
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Invalid token');
      }
    });

    it('should not be able to authenticate with token malformed', async () => {
      expect.assertions(2);

      try {
        await authService.authenticateUser('Bearer invalid-token');
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Error decoding token: jwt malformed');
      }
    });
  });

  describe('generateToken', () => {
    it('should be able generate token', async () => {
      const token = await authService.generateToken(user, true);

      expect(token).toBeDefined();
    });

    it('should not be possible to generate token', async () => {
      const signMock = jest.spyOn(fakeJwtService, 'sign');
      signMock.mockImplementation(() => {
        throw new Error('Erro ao gerar token');
      });

      expect.assertions(2);

      try {
        await authService.generateToken(user, true);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Error generating token: Erro ao gerar token');
        signMock.mockRestore();
      }
    });
  });

  describe('decodeToken', () => {
    let token: string;

    beforeAll(async () => {
      token = await authService.generateToken(user, true);
    });

    it('should be able to decode the token', async () => {
      const decodeToken = await authService.decodeToken(`Bearer ${token}`);

      expect(decodeToken).toBeDefined();
      expect(decodeToken).toStrictEqual(
        expect.objectContaining({
          sub: user.idNav,
          email: user.email,
          type: user.type,
          role: user.role
        })
      );
    });

    it('should not be possible to decode token without the bearer prefix', async () => {
      expect.assertions(2);

      try {
        await authService.decodeToken(token);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Invalid token');
      }
    });

    it('should not be possible to decode an invalid token', async () => {
      expect.assertions(2);

      try {
        await authService.decodeToken('');
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Invalid token');
      }
    });

    it('should not be possible to decode the token', async () => {
      const verifyMock = jest.spyOn(fakeJwtService, 'verify');
      verifyMock.mockImplementation(() => {
        throw new Error('Erro ao decodificar token');
      });

      expect.assertions(2);

      try {
        await authService.decodeToken(`Bearer ${token}`);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Error decoding token: Erro ao decodificar token');
        verifyMock.mockRestore();
      }
    });
  });

  describe('disconnectUser', () => {
    let token: string;

    beforeAll(async () => {
      token = await authService.login(user.email);
    });

    it('should be able disconnect user', async () => {
      const userAuthenticated = await authService.authenticateUser(`Bearer ${token}`);

      await authService.disconnectUser(user.idNav, userAuthenticated.token);

      const userDisconnected = await fakeUsersRepository.findUserById(user.idNav);

      expect(userDisconnected.magicHash).toBe(null);
      expect(userDisconnected.magicExpiration).toBe(null);
    });

    it('should not be possible disconnect an non-existing user', async () => {
      expect.assertions(2);

      try {
        await authService.disconnectUser('non-existing-user-id', `Bearer ${token}`);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'User with id = non-existing-user-id not found');
      }
    });

    it('should not be possible disconnect an user with invalid token', async () => {
      await authService.authenticateUser(`Bearer ${token}`);

      expect.assertions(2);

      try {
        await authService.disconnectUser(user.idNav, token);
      } catch (error) {
        expect(error).toBeInstanceOf(ConflictException);
        expect(error).toHaveProperty('message', 'Invalid token');
      }
    });
  });

  describe('checkRefreshToken', () => {
    let token: string;
    let userAuthenticated: IAuthenticateResponseDTO;

    beforeAll(async () => {
      token = await authService.login(user.email);
      userAuthenticated = await authService.authenticateUser(`Bearer ${token}`);
    });

    it('should return user if token verification is successful', async () => {
      const result = await authService.checkRefreshToken({
        refresh_token: userAuthenticated.refresh_token
      });

      expect(result).toEqual(user);
    });

    it('should throw NotFoundException if no refresh token provided', async () => {
      expect.assertions(2);

      try {
        await authService.checkRefreshToken({});
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'User not found');
      }
    });

    it('should throw NotFoundException if user not found for the given email', async () => {
      const decodeMock = jest.spyOn(fakeJwtService, 'decode');
      decodeMock.mockReturnValue({ email: 'nonexistent@example.com' });

      expect.assertions(2);

      try {
        await authService.checkRefreshToken({ refresh_token: 'fake_refresh_token' });
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'User with email = nonexistent@example.com not found'
        );
        decodeMock.mockRestore();
      }
    });

    it('should throw UnauthorizedException if token verification fails', async () => {
      const verifyMock = jest.spyOn(fakeJwtService, 'verify');
      verifyMock.mockImplementation(() => {
        throw new Error('Invalid signature');
      });

      expect.assertions(1);

      try {
        await authService.checkRefreshToken({ refresh_token: userAuthenticated.refresh_token });
      } catch (error) {
        expect(error).toBeInstanceOf(UnauthorizedException);
        verifyMock.mockRestore();
      }
    });
  });
});
