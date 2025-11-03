import { randomUUID } from 'crypto';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import {
  type City,
  type Company,
  type Country,
  type Governance,
  type HistoryGovernanceBranch,
  Roles,
  type State,
  UserTypes
} from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { StorageService } from 'storage';
import * as request from 'supertest';

jest.mock('../../../../../../../../packages/storage/src/storage.service.ts');

const mockStorageService = {
  getBlobClient: jest.fn(),
  uploadFile: jest.fn(),
  getFile: jest.fn(),
  deleteFile: jest.fn(),
  generateTemporaryUrl: jest.fn(),
  getFileNameAndExtension: jest.fn()
};

describe('HistoryGovernanceBranchController', () => {
  let token: string;
  let userData: User;
  let governanceData: Governance;
  let companyData: Company;
  let cityData: City;
  let stateData: State;
  let countryData: Country;
  let historyGovernanceBranchData: HistoryGovernanceBranch & { createdByUser: User };

  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    })
      .overrideProvider(StorageService)
      .useValue(mockStorageService)
      .compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);

    app = appModule.createNestApplication();

    countryData = await prismaService.country.create({
      data: {
        name: randomUUID()
      }
    });

    stateData = await prismaService.state.create({
      data: {
        name: randomUUID(),
        countryId: countryData.id
      }
    });

    cityData = await prismaService.city.create({
      data: {
        name: randomUUID(),
        stateId: stateData.id
      }
    });

    companyData = await prismaService.company.create({
      data: {
        document: randomUUID(),
        externalId: randomUUID(),
        name: randomUUID()
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: randomUUID(),
        email: randomUUID(),
        type: UserTypes.A2,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    governanceData = await prismaService.governance.create({
      data: {
        owner: {
          connect: {
            id: companyData.id
          }
        },
        createdByUser: {
          connect: {
            id: userData.id
          }
        },
        city: {
          connect: {
            id: cityData.id
          }
        },
        address: randomUUID(),
        cnpj: randomUUID(),
        legalName: randomUUID(),
        zipcode: randomUUID(),
        constitutionAt: new Date(),
        registrationAt: new Date()
      }
    });

    historyGovernanceBranchData = await prismaService.historyGovernanceBranch.create({
      data: {
        address: randomUUID(),
        cnpj: randomUUID(),
        constitutionAt: new Date(),
        purpose: randomUUID(),
        registrationAt: new Date(),
        zipcode: randomUUID(),
        complement: randomUUID(),
        version: 1,
        governanceBranch: {
          create: {
            address: randomUUID(),
            cnpj: randomUUID(),
            constitutionAt: new Date(),
            purpose: randomUUID(),
            registrationAt: new Date(),
            zipcode: randomUUID(),
            cityId: cityData.id,
            governanceId: governanceData.id
          }
        },
        city: {
          connect: {
            id: cityData.id
          }
        },
        createdByUser: {
          connect: {
            id: userData.id
          }
        },
        governance: {
          connect: {
            id: governanceData.id
          }
        }
      },
      include: {
        createdByUser: true
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.governance.delete({ where: { id: governanceData.id } });
    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.city.delete({ where: { id: cityData.id } });
    await prismaService.state.delete({ where: { id: stateData.id } });
    await prismaService.country.delete({ where: { id: countryData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });

    await prismaService.$disconnect();
    await app.close();
  });

  describe('findAll', () => {
    describe('success case', () => {
      it('should return all history branches', async () => {
        const response = await request(app.getHttpServer())
          .get(`/corporate/governance/history/branches/${governanceData.idNav}`)
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.OK);
        expect(response.body).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              cnpj: historyGovernanceBranchData.cnpj,
              street_address: historyGovernanceBranchData.address,
              complement: historyGovernanceBranchData.complement,
              zip_code: historyGovernanceBranchData.zipcode,
              purpose: historyGovernanceBranchData.purpose,
              created_by_user: {
                id: historyGovernanceBranchData.createdByUser.idNav,
                name: historyGovernanceBranchData.createdByUser.name
              }
            })
          ])
        );
      });
    });

    describe('error case', () => {
      it('should return an error when governance is not found', async () => {
        const INVALID_GOVERNANCE_ID = randomUUID();

        const response = await request(app.getHttpServer())
          .get(`/corporate/governance/history/branches/${INVALID_GOVERNANCE_ID}`)
          .set('Authorization', token);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `Governance with id = ${INVALID_GOVERNANCE_ID} not found`,
          statusCode: 404
        });
      });
    });
  });

  it('should return an error when an invalid token is provided', async () => {
    const response = await request(app.getHttpServer())
      .get('/corporate/governance/history/branches')
      .set('Authorization', 'non-existing-token');

    expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
    expect(response.body.message).toBe('Invalid bearer token');
  });
});
