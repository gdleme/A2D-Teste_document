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
import type { Country } from '../../entities/Country.entity';
import type { State } from '../../entities/State.entity';

describe('CountryController', () => {
  let token: string;
  let userData: User;
  let companyData: Company;
  let countryData: Country;
  let brasilCountryData: Country;
  let stateData: State;
  let brasilStateData: State;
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

    brasilCountryData = await prismaService.country.findFirst({
      where: {
        name: 'BRASIL'
      }
    });

    if (brasilCountryData === null) {
      brasilCountryData = await prismaService.country.create({
        data: {
          name: 'Brasil'
        }
      });
    }

    stateData = await prismaService.state.create({
      data: {
        name: 'any_state',
        countryId: countryData.id
      }
    });
    brasilStateData = await prismaService.state.create({
      data: {
        name: 'brasil_state',
        countryId: brasilCountryData.id
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.state.delete({ where: { id: stateData.id } });
    await prismaService.state.delete({ where: { id: brasilStateData.id } });
    await prismaService.country.delete({ where: { id: countryData.id } });
    if (brasilCountryData.name === 'Brasil') {
      await prismaService.country.delete({ where: { id: brasilCountryData.id } });
    }

    await prismaService.$disconnect();
    await app.close();
  });

  describe('findAllCase', () => {
    it('should return all countries for users', async () => {
      const response = await request(app.getHttpServer())
        .get('/countries')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: countryData.idNav,
            name: countryData.name
          }),
          expect.objectContaining({
            id: brasilCountryData.idNav,
            name: brasilCountryData.name
          })
        ])
      );
    });

    it('should not return all countries if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get('/countries')
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('findByCountryIdCase', () => {
    it('should return all states in the country of the given id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/countries/${countryData.idNav}/states`)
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

    it('should return all states of the country of the given brazil string', async () => {
      const response = await request(app.getHttpServer())
        .get('/countries/brasil/states')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: brasilStateData.idNav,
            name: brasilStateData.name
          })
        ])
      );
    });

    it('should not return all states for non-existing country provide', async () => {
      const response = await request(app.getHttpServer())
        .get('/countries/non-existing-country/states')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe('Country with id = non-existing-country not found');
    });

    it('should not return all countries if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get(`/countries/${countryData.idNav}/states`)
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });
});
