import { randomUUID } from 'crypto';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { Roles, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';
import type { City } from '../../entities/City.entity';
import type { Country } from '../../entities/Country.entity';
import type { State } from '../../entities/State.entity';

describe('StateController', () => {
  let token: string;
  let userData: User;
  let companyData: Company;
  let countryData: Country;
  let stateData: State;
  let cityData: City;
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
        externalId: randomUUID()
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: 'any_name_a2',
        email: randomUUID(),
        type: UserTypes.A2,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    countryData = await prismaService.country.create({
      data: {
        name: 'any_country'
      }
    });

    stateData = await prismaService.state.create({
      data: {
        name: 'any_state',
        countryId: countryData.id
      }
    });

    cityData = await prismaService.city.create({
      data: {
        name: 'any_city',
        stateId: stateData.id
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.city.delete({ where: { id: cityData.id } });
    await prismaService.state.delete({ where: { id: stateData.id } });
    await prismaService.country.delete({ where: { id: countryData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  describe('findAllCase', () => {
    it('should return all states', async () => {
      const response = await request(app.getHttpServer())
        .get('/states')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: stateData.idNav,
            name: stateData.name
          })
        ])
      );
    });
  });

  describe('findByStateIdCase', () => {
    it('should return all cities in the state of the given id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/states/${stateData.idNav}/cities`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: cityData.idNav,
            name: cityData.name
          })
        ])
      );
    });

    it('should not return all cities from a non-existing state', async () => {
      const response = await request(app.getHttpServer())
        .get('/states/non-existing-state/cities')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe('State with id = non-existing-state not found');
    });

    it('should not return all cities in a state if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get(`/states/${stateData.idNav}/cities`)
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });
});
