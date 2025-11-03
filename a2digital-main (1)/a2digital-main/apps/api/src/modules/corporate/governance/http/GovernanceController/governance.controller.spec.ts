import { randomInt, randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { HttpStatusCode } from 'axios';
import {
  type City,
  type Cnae,
  type CnpjStatus,
  CnpjStatuses,
  type Company,
  type CompanyType,
  type Country,
  type Governance,
  type GovernanceAdministrator,
  GovernanceAdministratorProfile,
  type GovernanceBranch,
  type HistoryAddress,
  type HistoryCnpjStatus,
  type HistoryCompanyType,
  type HistoryGovernanceAdministrator,
  type HistoryGovernanceBranch,
  type HistoryGovernanceCnae,
  type HistoryGovernanceLicense,
  type HistoryLegalName,
  type HistoryNire,
  type HistoryObjectPurpose,
  type HistoryShareCapital,
  type HistoryStateRegistration,
  type License,
  Roles,
  ShareCapitalType,
  type State,
  StateRegistrationStatus,
  type User,
  UserTypes
} from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { StorageService, type SuccessResponse } from 'storage';
import * as request from 'supertest';
import { ECnpjStatusesTranslate } from '../../enums/CnpjStatuses.enum';
import { ECreateAction } from '../../enums/CreateAction.enum';
import { EGovernanceAdministratorProfileTranslate } from '../../enums/GovernanceAdministratorProfile.enum';
import { EUpdateAction } from '../../enums/UpdateAction.enum';
import { HistoryGovernanceBranchFormatter } from '../../helpers/formatters/historyGovernanceBranch.formatter';
import { HistoryLicenseFormatter } from '../../helpers/formatters/historyLicense.formatter';
import { HistoryManagementFormatter } from '../../helpers/formatters/historyManagement.formatter';

jest.mock('@flipt-io/flipt', () => ({
  FliptApiClient: jest.fn().mockImplementation(() => ({
    evaluation: {
      variant: jest.fn().mockResolvedValue({
        match: true,
        variantKey: 'access-allowed',
        segmentKeys: ['enable-governance'],
        reason: 'MATCH_EVALUATION_REASON',
        variantAttachment: '',
        requestId: faker.string.uuid(),
        requestDurationMillis: 9.15662,
        timestamp: new Date().toDateString(),
        flagKey: 'governance'
      })
    }
  }))
}));

jest.mock('../../../../../../../../packages/storage/src/storage.service.ts');

const fileData: SuccessResponse = {
  id: '1',
  fileName: 'example',
  fileExtension: 'pdf',
  url: 'any_url'
};
const file = Buffer.from('fileContents');
const mockStorageService = {
  getBlobClient: jest.fn(),
  uploadFile: jest.fn(),
  getFile: jest.fn(),
  deleteFile: jest.fn(),
  generateTemporaryUrl: jest.fn(),
  getFileNameAndExtension: jest.fn()
};

describe('GovernanceController', () => {
  let token: string;
  let userData: User;
  let governanceData: Governance & { cnpjStatus: CnpjStatus };
  let historyAddressData: HistoryAddress & { city: City & { state: State & { country: Country } } };
  let historyCnaeData: HistoryGovernanceCnae & { cnae: Cnae };
  let historyBranchData: HistoryGovernanceBranch & {
    governanceBranch: GovernanceBranch;
    city: City & { state: State & { country: Country } };
  };
  let historyLegalName: HistoryLegalName;
  let historyCnpjStatusData: HistoryCnpjStatus & { cnpjStatus: CnpjStatus };
  let historyLicenseData: HistoryGovernanceLicense & { license: License };
  let historyManagementData: HistoryGovernanceAdministrator & {
    governanceAdministrator: GovernanceAdministrator;
  };
  let historyNireData: HistoryNire;
  let historyCompanyTypeData: HistoryCompanyType & { companyType: CompanyType };
  let historyPurposeData: HistoryObjectPurpose;
  let historyShareCapitalData: HistoryShareCapital;
  let historyStateRegistrationData: HistoryStateRegistration;
  let companyData: Company;
  let cityData: City;
  let stateData: State;
  let countryData: Country;
  const serProData = {
    ni: randomUUID(),
    establishmentType: randomUUID(),
    tradeName: randomUUID(),
    fantasyName: randomUUID(),
    registrationStatus: {
      code: randomUUID(),
      date: new Date(),
      reason: randomUUID()
    },
    legalNature: {
      code: randomUUID(),
      description: randomUUID()
    },
    incorporationDate: new Date(),
    mainCnae: {
      code: randomUUID(),
      description: randomUUID()
    },
    address: {
      streetType: randomUUID(),
      street: randomUUID(),
      number: randomUUID(),
      complement: randomUUID(),
      zipCode: randomUUID(),
      neighborhood: randomUUID(),
      city: {
        code: randomUUID(),
        description: randomUUID()
      },
      state: randomUUID(),
      country: {
        code: randomUUID(),
        description: randomUUID()
      }
    },
    jurisdictionCity: {
      code: randomUUID(),
      description: randomUUID()
    },
    phones: [],
    email: randomUUID(),
    authorizedCapital: randomInt(200),
    size: randomUUID(),
    specialSituation: randomUUID(),
    specialSituationDate: randomUUID(),
    administrators: []
  };

  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;

  const mockSerProService = {
    execute: jest.fn(),
    getAccessToken: jest.fn()
  };

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    })
      .overrideProvider(StorageService)
      .useValue(mockStorageService)
      .overrideProvider('SerProService')
      .useValue(mockSerProService)
      .compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);

    app = appModule.createNestApplication();

    countryData = await prismaService.country.create({
      data: {
        name: 'country'
      }
    });

    stateData = await prismaService.state.create({
      data: {
        name: 'state',
        countryId: countryData.id
      }
    });

    cityData = await prismaService.city.create({
      data: {
        name: 'city',
        stateId: stateData.id
      }
    });

    companyData = await prismaService.company.create({
      data: {
        document: randomUUID(),
        externalId: randomUUID(),
        name: 'company name'
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: 'user name',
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
        address: 'governance address',
        cnpj: 'governance cnpj',
        legalName: 'governance legal name',
        zipcode: 'governance zip code',
        constitutionAt: new Date(),
        registrationAt: new Date()
      },
      include: {
        cnpjStatus: true
      }
    });

    historyAddressData = await prismaService.historyAddress.create({
      data: {
        address: governanceData.address,
        operatedAt: new Date(),
        version: 1,
        complement: governanceData.complement,
        zipcode: governanceData.zipcode,
        createdByUser: {
          connect: {
            id: userData.id
          }
        },
        governance: {
          connect: {
            id: governanceData.id
          }
        },
        city: {
          connect: {
            id: cityData.id
          }
        }
      },
      include: {
        city: {
          include: {
            state: {
              include: {
                country: true
              }
            }
          }
        }
      }
    });

    historyCnaeData = await prismaService.historyGovernanceCnae.create({
      data: {
        cnae: {
          create: {
            code: 'cnae code',
            title: 'cnae title'
          }
        },
        operatedAt: new Date(),
        version: 1,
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
        cnae: true
      }
    });

    historyBranchData = await prismaService.historyGovernanceBranch.create({
      data: {
        address: 'branch address',
        cnpj: 'branch cnpj',
        constitutionAt: new Date(),
        purpose: 'branch purpose',
        registrationAt: new Date(),
        zipcode: 'branch zip code',
        complement: 'branch complement',
        version: 1,
        governanceBranch: {
          create: {
            address: 'branch address',
            cnpj: 'branch cnpj',
            constitutionAt: new Date(),
            purpose: 'branch purpose',
            registrationAt: new Date(),
            zipcode: 'branch zip code',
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
        createdByUser: true,
        governanceBranch: true,
        city: {
          include: {
            state: {
              include: {
                country: true
              }
            }
          }
        }
      }
    });

    historyLegalName = await prismaService.historyLegalName.create({
      data: {
        legalName: governanceData.legalName,
        operatedAt: new Date(),
        version: 1,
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
      }
    });

    historyCnpjStatusData = await prismaService.historyCnpjStatus.create({
      data: {
        operatedAt: new Date(),
        version: 1,
        cnpjStatus: {
          create: {
            title: CnpjStatuses.ACTIVE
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
        cnpjStatus: true
      }
    });

    historyLicenseData = await prismaService.historyGovernanceLicense.create({
      data: {
        expiredAt: new Date(),
        issuedAt: new Date(),
        operatedAt: new Date(),
        version: 1,
        license: {
          create: {
            title: 'license title'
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
        license: true
      }
    });

    historyManagementData = await prismaService.historyGovernanceAdministrator.create({
      data: {
        name: 'manager name',
        profile: GovernanceAdministratorProfile.SOCIO,
        operatedAt: new Date(),
        version: 1,
        governanceAdministrator: {
          create: {
            name: 'manager name',
            operatedAt: new Date(),
            profile: GovernanceAdministratorProfile.SOCIO,
            governanceId: governanceData.id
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
        governanceAdministrator: true
      }
    });

    const CURRENT_DATE = new Date();

    historyNireData = await prismaService.historyNire.create({
      data: {
        nire: 'nire',
        operatedAt: new Date(),
        version: 1,
        createdAt: CURRENT_DATE,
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
      }
    });

    historyCompanyTypeData = await prismaService.historyCompanyType.create({
      data: {
        operatedAt: new Date(),
        version: 1,
        createdAt: CURRENT_DATE,
        companyType: {
          create: {
            title: 'company type title'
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
        companyType: true
      }
    });

    historyPurposeData = await prismaService.historyObjectPurpose.create({
      data: {
        objectPurpose: 'purpose',
        objectPurposeAt: new Date(),
        operatedAt: new Date(),
        version: 1,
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
      }
    });

    historyShareCapitalData = await prismaService.historyShareCapital.create({
      data: {
        amount: randomInt(200),
        shareCapitalType: ShareCapitalType.POSITIVE,
        holdedStock: randomInt(200),
        stock: randomInt(200),
        operatedAt: new Date(),
        version: 1,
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
      }
    });

    historyStateRegistrationData = await prismaService.historyStateRegistration.create({
      data: {
        status: StateRegistrationStatus.ACTIVE,
        stateRegistration: 'state registration',
        operatedAt: new Date(),
        version: 1,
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
      }
    });

    governanceData = await prismaService.governance.update({
      where: {
        id: governanceData.id
      },
      data: {
        nire: historyNireData.nire,
        stateRegistration: historyStateRegistrationData.stateRegistration,
        address: historyAddressData.address,
        zipcode: historyAddressData.zipcode,
        purpose: historyPurposeData.objectPurpose,
        shareCapital: historyShareCapitalData.amount,
        cnaes: {
          connectOrCreate: {
            where: {
              id: historyCnaeData.cnaeId
            },
            create: {
              cnaeId: historyCnaeData.cnaeId
            }
          }
        },
        cnpjStatus: {
          connect: {
            id: historyCnpjStatusData.cnpjStatus.id
          }
        },
        licenses: {
          connectOrCreate: {
            where: {
              id: historyLicenseData.id
            },
            create: {
              expiredAt: historyLicenseData.expiredAt,
              issuedAt: historyLicenseData.issuedAt,
              licenseId: historyLicenseData.licenseId
            }
          }
        },
        branches: {
          connect: {
            id: historyBranchData.governanceBranchId
          }
        },
        companyType: {
          connect: {
            id: historyCompanyTypeData.companyTypeId
          }
        }
      },
      include: {
        cnpjStatus: true
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.governance.deleteMany({ where: { createdBy: userData.id } });
    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.city.delete({ where: { id: cityData.id } });
    await prismaService.state.delete({ where: { id: stateData.id } });
    await prismaService.country.delete({ where: { id: countryData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });

    await prismaService.$disconnect();
    await app.close();
  });

  beforeEach(() => {
    mockStorageService.getBlobClient.mockResolvedValue({});
    mockStorageService.uploadFile.mockResolvedValue(fileData);
    mockStorageService.getFile.mockResolvedValue(new ReadableStream());
    mockStorageService.generateTemporaryUrl.mockResolvedValue(fileData.url);
    mockStorageService.deleteFile.mockResolvedValue('File deleted successfully.');
    mockStorageService.getFileNameAndExtension.mockReturnValue({
      name: fileData.fileName,
      extension: fileData.fileExtension
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return an error when an invalid token is provided', async () => {
    const response = await request(app.getHttpServer())
      .get('/corporate/governance/history/addresses')
      .set('Authorization', 'non-existing-token');

    expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
    expect(response.body.message).toBe('Invalid bearer token');
  });

  describe('findAll', () => {
    describe('success case', () => {
      it('should return a governance list', async () => {
        const response = await request(app.getHttpServer())
          .get('/corporate/governance')
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.OK);
        expect(response.body).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              id: governanceData.idNav,
              cnpj: governanceData.cnpj,
              legal_name: governanceData.legalName,
              status: ECnpjStatusesTranslate.ACTIVE
            })
          ])
        );
      });
    });

    describe('error case', () => {
      it('should return an error when user id not found', async () => {
        const INVALID_USER_ID = randomUUID();

        let invalidToken = await authService.generateToken(
          { ...userData, idNav: INVALID_USER_ID },
          true
        );
        invalidToken = `Bearer ${invalidToken}`;

        const response = await request(app.getHttpServer())
          .get('/corporate/governance')
          .set('Authorization', invalidToken);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `User with id = ${INVALID_USER_ID} not found`,
          statusCode: HttpStatus.NOT_FOUND
        });
      });
    });
  });

  describe('findById', () => {
    describe('success case', () => {
      it('should return a governance', async () => {
        const response = await request(app.getHttpServer())
          .get(`/corporate/governance/${governanceData.idNav}`)
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.OK);
        expect(response.body).toStrictEqual(
          expect.objectContaining({
            id: governanceData.idNav,
            legal_name: governanceData.legalName,
            cnpj: governanceData.cnpj,
            status: ECnpjStatusesTranslate.ACTIVE,
            management: expect.arrayContaining([
              expect.objectContaining({
                id: historyManagementData.governanceAdministrator.idNav,
                name: historyManagementData.governanceAdministrator.name,
                profile: EGovernanceAdministratorProfileTranslate[historyManagementData.profile]
              })
            ]),
            purpose: governanceData.purpose,
            nire: governanceData.nire,
            company_type: historyCompanyTypeData.companyType.title,
            share_capital: governanceData.shareCapital,
            branches: expect.arrayContaining([
              expect.objectContaining({
                id: historyBranchData.governanceBranch.idNav
              })
            ])
          })
        );
      });
    });

    describe('error case', () => {
      it('should return an error when governance id not found', async () => {
        const INVALID_GOVERNANCE_ID = randomUUID();

        const response = await request(app.getHttpServer())
          .get(`/corporate/governance/${INVALID_GOVERNANCE_ID}`)
          .set('Authorization', token);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `Governance with id = ${INVALID_GOVERNANCE_ID} not found`,
          statusCode: HttpStatus.NOT_FOUND
        });
      });
    });
  });

  describe('getExtract', () => {
    describe('findById', () => {
      describe('success case', () => {
        it('should return a governance', async () => {
          const response = await request(app.getHttpServer())
            .get(`/corporate/governance/extract/${governanceData.idNav}`)
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatus.OK);
          expect(response.body).toStrictEqual(
            expect.objectContaining({
              id: governanceData.idNav,
              cnpj: governanceData.cnpj,
              legal_name: governanceData.legalName,
              state_registration: governanceData.stateRegistration,
              status: governanceData.cnpjStatus.title,
              cnpj_statuses: expect.arrayContaining([
                expect.objectContaining({
                  id: historyCnpjStatusData.idNav,
                  status: ECnpjStatusesTranslate[historyCnpjStatusData.cnpjStatus.title]
                })
              ]),
              nires: expect.arrayContaining([
                expect.objectContaining({
                  id: historyNireData.idNav,
                  nire: historyNireData.nire
                })
              ]),
              addresses: expect.arrayContaining([
                expect.objectContaining({
                  id: historyAddressData.idNav,
                  address: `${historyAddressData.address}, ${historyAddressData.city.name}, ${historyAddressData.city.state.name} - ${historyAddressData.city.state.country.name}`
                })
              ]),
              share_capitals: expect.arrayContaining([
                expect.objectContaining({
                  id: historyShareCapitalData.idNav,
                  amount: historyShareCapitalData.amount,
                  stock: historyShareCapitalData.stock,
                  holded_stock: historyShareCapitalData.holdedStock,
                  share_capital_type: historyShareCapitalData.shareCapitalType
                })
              ]),
              cnaes: expect.arrayContaining([
                expect.objectContaining({
                  id: historyCnaeData.idNav,
                  code: historyCnaeData.cnae.code,
                  cnae: historyCnaeData.cnae.title
                })
              ]),
              purposes: expect.arrayContaining([
                expect.objectContaining({
                  id: historyPurposeData.idNav,
                  purpose: historyPurposeData.objectPurpose
                })
              ]),
              management: expect.arrayContaining(
                new HistoryManagementFormatter()
                  .handleExtract([historyManagementData])
                  .map(({ id, name, operation, profile }) =>
                    expect.objectContaining({
                      id,
                      name,
                      profile,
                      operation
                    })
                  )
              ),
              branches: expect.arrayContaining(
                new HistoryGovernanceBranchFormatter()
                  .handleExtract([historyBranchData])
                  .map(({ address, cnpj, id, operation }) =>
                    expect.objectContaining({
                      id,
                      address,
                      cnpj,
                      operation
                    })
                  )
              ),
              licenses: expect.arrayContaining(
                new HistoryLicenseFormatter()
                  .handleExtract([historyLicenseData])
                  .map(({ id, license }) => expect.objectContaining({ id, license }))
              )
            })
          );
        });
      });

      describe('error case', () => {
        it('should return an error when governance id not found', async () => {
          const INVALID_GOVERNANCE_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .get(`/corporate/governance/extract/${INVALID_GOVERNANCE_ID}`)
            .set('Authorization', token);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `Governance with id = ${INVALID_GOVERNANCE_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });
      });
    });
  });

  describe('create', () => {
    describe('success cases', () => {
      it('should to create a new governance by company id', async () => {
        mockSerProService.execute.mockResolvedValue(serProData);

        const response = await request(app.getHttpServer())
          .post('/corporate/governance')
          .send({
            cnpj: serProData.ni,
            net_office_client_id: companyData.idNav
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.CREATED);
        expect(response.body).toStrictEqual(
          expect.objectContaining({
            legal_name: serProData.tradeName
          })
        );

        await prismaService.governance.delete({ where: { idNav: response.body.id } });
      });

      it('should to create a new governance by company external id', async () => {
        mockSerProService.execute.mockResolvedValue(serProData);

        const response = await request(app.getHttpServer())
          .post('/corporate/governance')
          .send({
            cnpj: serProData.ni,
            net_office_client_id: companyData.externalId
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.CREATED);
        expect(response.body).toStrictEqual(
          expect.objectContaining({
            legal_name: serProData.tradeName
          })
        );

        await prismaService.governance.delete({ where: { idNav: response.body.id } });
      });
    });

    describe('error cases', () => {
      it('should throw an error when a company by id or external id is not found', async () => {
        const INVALID_COMPANY_ID = randomUUID();

        const response = await request(app.getHttpServer())
          .post('/corporate/governance')
          .send({
            cnpj: serProData.ni,
            net_office_client_id: INVALID_COMPANY_ID
          })
          .set('Authorization', token);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `NetOffice client with id = ${INVALID_COMPANY_ID} not found`,
          statusCode: HttpStatus.NOT_FOUND
        });
      });

      it('should throw an error when a governance already exists', async () => {
        const response = await request(app.getHttpServer())
          .post('/corporate/governance')
          .send({
            cnpj: governanceData.cnpj,
            net_office_client_id: companyData.idNav
          })
          .set('Authorization', token);

        expect(response.body).toEqual({
          error: 'Conflict',
          message: `Governance with cnpj = ${governanceData.cnpj} already exists`,
          statusCode: HttpStatusCode.Conflict
        });
      });

      it('should return an error when user id not found', async () => {
        const INVALID_USER_ID = randomUUID();

        let invalidToken = await authService.generateToken(
          { ...userData, idNav: INVALID_USER_ID },
          true
        );
        invalidToken = `Bearer ${invalidToken}`;

        const response = await request(app.getHttpServer())
          .post('/corporate/governance')
          .send({
            cnpj: serProData.ni,
            net_office_client_id: companyData.idNav
          })
          .set('Authorization', invalidToken);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `User with id = ${INVALID_USER_ID} not found`,
          statusCode: HttpStatus.NOT_FOUND
        });
      });

      it('should throw an error when a governance already exists', async () => {
        mockSerProService.execute.mockResolvedValue(null);

        const INVALID_CNPJ = randomUUID();

        const response = await request(app.getHttpServer())
          .post('/corporate/governance')
          .send({
            cnpj: INVALID_CNPJ,
            net_office_client_id: companyData.idNav
          })
          .set('Authorization', token);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `Company in serpro with cnpj = ${INVALID_CNPJ} not found`,
          statusCode: HttpStatusCode.NotFound
        });
      });
    });
  });

  describe('bulkCreate', () => {
    describe('success case', () => {
      it('should return the number of governances created and the errors with their descriptions', async () => {
        const INVALID_COMPANY_ID = randomUUID();
        const INVALID_CNPJ = randomUUID();

        mockSerProService.execute
          .mockResolvedValueOnce(serProData)
          .mockResolvedValueOnce({ ...serProData, cnpj: randomUUID() })
          .mockResolvedValueOnce(null);

        const fileContents = `CNPJ,ID Net Office
        ${randomUUID()},${companyData.idNav}
        ${randomUUID()},${companyData.externalId}\n${INVALID_CNPJ},${INVALID_COMPANY_ID}\n${INVALID_CNPJ},${companyData.idNav}`;

        const buffer = Buffer.from(fileContents);

        const response = await request(app.getHttpServer())
          .post('/corporate/governance/bulk-create')
          .set('Authorization', token)
          .attach('file', buffer, 'example.csv');

        expect(response.body).toStrictEqual({
          success: 2,
          errors: expect.arrayContaining([
            {
              cnpj: INVALID_CNPJ,
              error: `NetOffice client with id = ${INVALID_COMPANY_ID} not found`
            },
            {
              cnpj: INVALID_CNPJ,
              error: `Company in serpro with cnpj = ${INVALID_CNPJ} not found`
            }
          ])
        });
      });
    });

    describe('error cases', () => {
      it('should return an error when cnpj column is missing', async () => {
        const fileContents = `ID Net Office\n${companyData.idNav}`;

        const buffer = Buffer.from(fileContents);

        const response = await request(app.getHttpServer())
          .post('/corporate/governance/bulk-create')
          .set('Authorization', token)
          .attach('file', buffer, 'example.csv');

        expect(response.body).toEqual({
          error: 'Bad Request',
          message: 'Cnpj column is missing',
          statusCode: HttpStatus.BAD_REQUEST
        });
      });

      it('should return an error when id net office column is missing', async () => {
        const fileContents = `CNPJ\n${serProData.ni}`;

        const buffer = Buffer.from(fileContents);

        const response = await request(app.getHttpServer())
          .post('/corporate/governance/bulk-create')
          .set('Authorization', token)
          .attach('file', buffer, 'example.csv');

        expect(response.body).toEqual({
          error: 'Bad Request',
          message: 'ID Net Office column is missing',
          statusCode: HttpStatus.BAD_REQUEST
        });
      });
    });
  });

  describe('createByCategory', () => {
    describe('success case', () => {
      it('should return status 204 when an address is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.ADDRESS}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            address: randomUUID(),
            complement: randomUUID(),
            zip_code: randomUUID(),
            city_id: cityData.idNav,
            state_id: stateData.idNav,
            country_id: countryData.idNav
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a branch is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.BRANCHES}/${governanceData.idNav}`)
          .send({
            constitution_at: new Date(),
            registration_at: new Date(),
            nire: randomUUID(),
            cnpj: randomUUID(),
            address: randomUUID(),
            complement: randomUUID(),
            zip_code: randomUUID(),
            city_id: cityData.idNav,
            activities: randomUUID()
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a cnae is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.CNAE}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            code: randomUUID(),
            title: randomUUID()
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a legal name is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.SOCIAL_REASON}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            legal_name: randomUUID(),
            cnpj_status: CnpjStatuses.ACTIVE,
            expired_at: new Date()
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a license is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.LICENSES}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            license: randomUUID(),
            expired_at: new Date()
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a management is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.MANAGEMENT}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            name: randomUUID(),
            cnpj: randomUUID(),
            leave_date: null,
            term_start_date: null,
            term_end_date: null,
            profile: GovernanceAdministratorProfile.SOCIO
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a nire and company type are created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.JURIDICAL_NATURE}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            nire: randomUUID(),
            company_type: randomUUID(),
            expired_at: new Date()
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a purpose is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.SOCIAL_PURPOSE}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            purpose: randomUUID()
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a share capital is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.SHARE_CAPITAL}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            type: ShareCapitalType.POSITIVE,
            value: randomInt(200),
            stock: randomInt(200),
            holded_stock: randomInt(200)
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });

      it('should return status 204 when a state registration is created successfully', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/${ECreateAction.STATE_REGISTRATION}/${governanceData.idNav}`)
          .send({
            operated_at: new Date(),
            state_registration: randomUUID(),
            status: StateRegistrationStatus.ACTIVE
          })
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });
    });

    describe('error cases', () => {
      describe('controller', () => {
        it('should return an error when governance is not found', async () => {
          const INVALID_GOVERNANCE_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/${ECreateAction.ADDRESS}/${INVALID_GOVERNANCE_ID}`)
            .set('Authorization', token);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `Governance with id = ${INVALID_GOVERNANCE_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when user is not found', async () => {
          const INVALID_USER_ID = randomUUID();

          let invalidToken = await authService.generateToken(
            { ...userData, idNav: INVALID_USER_ID },
            true
          );
          invalidToken = `Bearer ${invalidToken}`;

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/${ECreateAction.ADDRESS}/${governanceData.idNav}`)
            .set('Authorization', invalidToken);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `User with id = ${INVALID_USER_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when category is not found', async () => {
          const INVALID_CATEGORY = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/${INVALID_CATEGORY}/${governanceData.idNav}`)
            .set('Authorization', token);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `Category with name = ${INVALID_CATEGORY} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });
      });

      describe('services', () => {
        it('should return an error when the city is not found when creating a new address', async () => {
          const INVALID_CITY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/${ECreateAction.ADDRESS}/${governanceData.idNav}`)
            .send({
              city_id: INVALID_CITY_ID
            })
            .set('Authorization', token);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `City with id = ${INVALID_CITY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when the city is not found when creating a new branch', async () => {
          const INVALID_CITY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/${ECreateAction.BRANCHES}/${governanceData.idNav}`)
            .send({
              city_id: INVALID_CITY_ID
            })
            .set('Authorization', token);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `City with id = ${INVALID_CITY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });
      });
    });
  });

  describe('updateByCategory', () => {
    describe('success case', () => {
      describe('legal name and cnpj status', () => {
        it('should return no content when history legal name is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.SOCIAL_REASON}/${governanceData.idNav}`)
            .send({
              id: historyLegalName.idNav,
              legal_name: randomUUID(),
              operated_at: new Date()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });

        it('should return no content when history cnpj status is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.CNPJ_STATUS}/${governanceData.idNav}`)
            .send({
              id: historyCnpjStatusData.idNav,
              status: randomUUID(),
              operated_at: new Date()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('address', () => {
        it('should return no content when history address is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.ADDRESS}/${governanceData.idNav}`)
            .send({
              id: historyAddressData.idNav,
              operated_at: new Date(),
              address: randomUUID(),
              complement: randomUUID(),
              zip_code: randomUUID(),
              city_id: cityData.idNav
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('branch', () => {
        it('should return no content when history branch is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.BRANCHES}/${governanceData.idNav}`)
            .send({
              id: historyBranchData.idNav,
              operated_at: new Date(),
              registration_at: new Date(),
              constitution_at: new Date(),
              cnpj: randomUUID(),
              nire: randomUUID(),
              activities: randomUUID(),
              address: randomUUID(),
              complement: randomUUID(),
              zip_code: randomUUID(),
              city_id: cityData.idNav
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('cnae', () => {
        it('should return no content when history cnae is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.CNAE}/${governanceData.idNav}`)
            .send({
              id: historyCnaeData.idNav,
              operated_at: new Date(),
              title: randomUUID(),
              cnae: randomUUID()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('nire and company type', () => {
        it('should return no content when history nire is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.JURIDICAL_NATURE}/${governanceData.idNav}`)
            .send({
              nire_id: historyNireData.idNav,
              company_type_id: historyCompanyTypeData.idNav,
              nire: randomUUID(),
              company_type: randomUUID(),
              operated_at: new Date()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });

        it('should return no content when history company type is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.JURIDICAL_NATURE}/${governanceData.idNav}`)
            .send({
              nire_id: historyNireData.idNav,
              company_type_id: historyCompanyTypeData.idNav,
              nire: randomUUID(),
              company_type: randomUUID(),
              operated_at: new Date()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('license', () => {
        it('should return no content when history license is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.LICENSES}/${governanceData.idNav}`)
            .send({
              id: historyLicenseData.idNav,
              operated_at: new Date(),
              title: randomUUID(),
              expired_at: new Date()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('management', () => {
        it('should return no content when history management is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.MANAGEMENT}/${governanceData.idNav}`)
            .send({
              id: historyManagementData.idNav,
              operated_at: new Date(),
              profile: GovernanceAdministratorProfile.SOCIO,
              name: randomUUID(),
              cnpj: randomUUID(),
              leave_date: null,
              term_start_date: null,
              term_end_date: null,
              complement: randomUUID()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('share capital', () => {
        it('should return no content when history share capital is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.SHARE_CAPITAL}/${governanceData.idNav}`)
            .send({
              id: historyShareCapitalData.idNav,
              operated_at: new Date(),
              type: ShareCapitalType.NEGATIVE,
              amount: randomInt(200),
              stock: randomInt(200),
              holded_stock: randomInt(200)
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('purpose', () => {
        it('should return no content when history purpose is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.SOCIAL_PURPOSE}/${governanceData.idNav}`)
            .send({
              id: historyPurposeData.idNav,
              operated_at: new Date(),
              object_purpose: randomUUID()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });

      describe('state registration', () => {
        it('should return no content when history state registration is updated', async () => {
          const response = await request(app.getHttpServer())
            .put(
              `/corporate/governance/${EUpdateAction.STATE_REGISTRATION}/${governanceData.idNav}`
            )
            .send({
              id: historyStateRegistrationData.idNav,
              operated_at: new Date(),
              status: StateRegistrationStatus.SUSPENDED,
              state_registration: randomUUID()
            })
            .set('Authorization', token);

          expect(response.statusCode).toBe(HttpStatusCode.NoContent);
        });
      });
    });

    describe('error cases', () => {
      describe('controller', () => {
        it('should return an error when governance is not found', async () => {
          const INVALID_GOVERNANCE_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.ADDRESS}/${INVALID_GOVERNANCE_ID}`)
            .set('Authorization', token);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `Governance with id = ${INVALID_GOVERNANCE_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when user is not found', async () => {
          const INVALID_USER_ID = randomUUID();

          let invalidToken = await authService.generateToken(
            { ...userData, idNav: INVALID_USER_ID },
            true
          );
          invalidToken = `Bearer ${invalidToken}`;

          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${EUpdateAction.ADDRESS}/${governanceData.idNav}`)
            .set('Authorization', invalidToken);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `User with id = ${INVALID_USER_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when category is not found', async () => {
          const INVALID_CATEGORY = randomUUID();

          const response = await request(app.getHttpServer())
            .put(`/corporate/governance/${INVALID_CATEGORY}/${governanceData.idNav}`)
            .set('Authorization', token);

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `Category with name = ${INVALID_CATEGORY} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });
      });

      describe('services', () => {
        describe('legal name and cnpj status', () => {
          it('should return an error when history legal name is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.SOCIAL_REASON}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                legal_name: randomUUID(),
                operated_at: new Date()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });

          it('should return an error when history cnpj status is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.CNPJ_STATUS}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                status: randomUUID(),
                operated_at: new Date()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('address', () => {
          it('should return an error when history address is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.ADDRESS}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                operated_at: new Date(),
                address: randomUUID(),
                complement: randomUUID(),
                zip_code: randomUUID(),
                city_id: cityData.idNav
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });

          it('should return an error when city is not found', async () => {
            const INVALID_CITY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.ADDRESS}/${governanceData.idNav}`)
              .send({
                id: historyAddressData.idNav,
                operated_at: new Date(),
                address: randomUUID(),
                complement: randomUUID(),
                zip_code: randomUUID(),
                city_id: INVALID_CITY_ID
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `City with id = ${INVALID_CITY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('branch', () => {
          it('should return an error when history branch is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.BRANCHES}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                operated_at: new Date(),
                registration_at: new Date(),
                constitution_at: new Date(),
                cnpj: randomUUID(),
                nire: randomUUID(),
                activities: randomUUID(),
                address: randomUUID(),
                complement: randomUUID(),
                zip_code: randomUUID(),
                city_id: cityData.idNav
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });

          it('should return an error when city is not found', async () => {
            const INVALID_CITY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.BRANCHES}/${governanceData.idNav}`)
              .send({
                id: historyBranchData.idNav,
                operated_at: new Date(),
                registration_at: new Date(),
                constitution_at: new Date(),
                cnpj: randomUUID(),
                nire: randomUUID(),
                activities: randomUUID(),
                address: randomUUID(),
                complement: randomUUID(),
                zip_code: randomUUID(),
                city_id: INVALID_CITY_ID
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `City with id = ${INVALID_CITY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('cnae', () => {
          it('should return an error when history cnae is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.CNAE}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                operated_at: new Date(),
                title: randomUUID(),
                cnae: randomUUID()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('nire and company type', () => {
          it('should return an error when history nire is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(
                `/corporate/governance/${EUpdateAction.JURIDICAL_NATURE}/${governanceData.idNav}`
              )
              .send({
                nire_id: INVALID_HISTORY_ID,
                company_type_id: historyCompanyTypeData.idNav,
                nire: randomUUID(),
                company_type: randomUUID(),
                operated_at: new Date()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History nire with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });

          it('should return an error when history company type is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(
                `/corporate/governance/${EUpdateAction.JURIDICAL_NATURE}/${governanceData.idNav}`
              )
              .send({
                nire_id: historyNireData.idNav,
                company_type_id: INVALID_HISTORY_ID,
                nire: randomUUID(),
                company_type: randomUUID(),
                operated_at: new Date()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History company type with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('license', () => {
          it('should return an error when history license is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.LICENSES}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                operated_at: new Date(),
                title: randomUUID(),
                expired_at: new Date()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('management', () => {
          it('should return an error when history management is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.MANAGEMENT}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                operated_at: new Date(),
                profile: randomUUID(),
                name: randomUUID(),
                cnpj: randomUUID(),
                leave_date: null,
                term_start_date: null,
                term_end_date: null,
                complement: randomUUID()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('share capital', () => {
          it('should return an error when history share capital is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.SHARE_CAPITAL}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                operated_at: new Date(),
                type: randomUUID(),
                amount: randomInt(200),
                stock: randomInt(200),
                holded_stock: randomInt(200)
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('purpose', () => {
          it('should return an error when history purpose is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(`/corporate/governance/${EUpdateAction.SOCIAL_PURPOSE}/${governanceData.idNav}`)
              .send({
                id: INVALID_HISTORY_ID,
                operated_at: new Date(),
                object_purpose: randomUUID()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });

        describe('state registration', () => {
          it('should return an error when history state registration is not found', async () => {
            const INVALID_HISTORY_ID = randomUUID();

            const response = await request(app.getHttpServer())
              .put(
                `/corporate/governance/${EUpdateAction.STATE_REGISTRATION}/${governanceData.idNav}`
              )
              .send({
                id: INVALID_HISTORY_ID,
                operated_at: new Date(),
                state_registration: randomUUID(),
                status: randomUUID()
              })
              .set('Authorization', token);

            expect(response.body).toEqual({
              error: 'Not Found',
              message: `History with id = ${INVALID_HISTORY_ID} not found`,
              statusCode: HttpStatus.NOT_FOUND
            });
          });
        });
      });
    });
  });

  describe('uploadDocument', () => {
    describe('success cases', () => {
      it('should return the document id when the file is uploaded to history legal name', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyLegalName.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.SOCIAL_REASON });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });

      it('should return the document id when the file is uploaded to history branch', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyBranchData.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.BRANCHES });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });

      it('should return the document id when the file is uploaded to history address', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyAddressData.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.ADDRESS });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });

      it('should return the document id when the file is uploaded to history cnae', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyCnaeData.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.CNAE });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });

      it('should return the document id when the file is uploaded to history license', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyLicenseData.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.LICENSES });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });

      it('should return the document id when the file is uploaded to history share capital', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyShareCapitalData.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.SHARE_CAPITAL });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });

      it('should return the document id when the file is uploaded to history purpose', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyPurposeData.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.SOCIAL_PURPOSE });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });

      it('should return the document id when the file is uploaded to history management', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyManagementData.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.MANAGEMENT });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });

      it('should return the document id when the file is uploaded to history state registration', async () => {
        const response = await request(app.getHttpServer())
          .post(`/corporate/governance/documents/history/${historyStateRegistrationData.idNav}`)
          .set('Authorization', token)
          .attach('file', file, 'example.pdf')
          .field({ cnpj: governanceData.cnpj, category: EUpdateAction.STATE_REGISTRATION });

        const document = await prismaService.document.findUnique({
          where: {
            idNav: response.body.id
          }
        });

        await prismaService.document.delete({
          where: {
            idNav: response.body.id
          }
        });

        expect(response.body).toEqual({ id: document.idNav });
        expect(document.url).toEqual(fileData.fileName);
      });
    });

    describe('error cases', () => {
      describe('controller', () => {
        it('should return an error when file is not provided', async () => {
          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${historyAddressData.idNav}`)
            .set('Authorization', token)
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.ADDRESS });

          expect(response.body).toEqual({
            error: 'Bad Request',
            message: 'File is required',
            statusCode: HttpStatus.BAD_REQUEST
          });
        });

        it('should return an error when cnpj is not provided', async () => {
          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${historyAddressData.idNav}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ category: EUpdateAction.ADDRESS });

          expect(response.body).toEqual({
            error: 'Bad Request',
            message: 'Cnpj is required',
            statusCode: HttpStatus.BAD_REQUEST
          });
        });

        it('should return an error when category does not exist', async () => {
          const INVALID_CATEGORY = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${historyAddressData.idNav}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: INVALID_CATEGORY });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `Category with name = ${INVALID_CATEGORY} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });
      });

      describe('service', () => {
        it('should return an error when history legal name is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.SOCIAL_REASON });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History legal name with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when history address is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.ADDRESS });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History address with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when history branch is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.BRANCHES });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History branch with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when history cnae is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.CNAE });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History cnae with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when history license is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.LICENSES });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History license with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when history management is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.MANAGEMENT });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History management with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when history purpose is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.SOCIAL_PURPOSE });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History purpose with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when history share capital is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.SHARE_CAPITAL });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History share capital with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });

        it('should return an error when history state registration is not found', async () => {
          const INVALID_HISTORY_ID = randomUUID();

          const response = await request(app.getHttpServer())
            .post(`/corporate/governance/documents/history/${INVALID_HISTORY_ID}`)
            .set('Authorization', token)
            .attach('file', file, 'example.pdf')
            .field({ cnpj: governanceData.cnpj, category: EUpdateAction.STATE_REGISTRATION });

          expect(response.body).toEqual({
            error: 'Not Found',
            message: `History state registration with id = ${INVALID_HISTORY_ID} not found`,
            statusCode: HttpStatus.NOT_FOUND
          });
        });
      });
    });
  });

  describe('listGovernancesCnpjs', () => {
    describe('success case', () => {
      it('should return a governance cnpj list', async () => {
        const response = await request(app.getHttpServer())
          .get('/corporate/governance/list/cnpjs')
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.OK);
        expect(response.body).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              id: governanceData.idNav,
              cnpj: governanceData.cnpj
            })
          ])
        );
      });
    });

    describe('error cases', () => {
      it('should return an error when user id not found', async () => {
        const INVALID_USER_ID = randomUUID();

        let invalidToken = await authService.generateToken(
          { ...userData, idNav: INVALID_USER_ID },
          true
        );
        invalidToken = `Bearer ${invalidToken}`;

        const response = await request(app.getHttpServer())
          .get('/corporate/governance/list/cnpjs')
          .set('Authorization', invalidToken);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `User with id = ${INVALID_USER_ID} not found`,
          statusCode: HttpStatus.NOT_FOUND
        });
      });
    });
  });

  describe('deleteGovernance', () => {
    describe('success case', () => {
      it('should return a governance', async () => {
        const governanceToDelete = await prismaService.governance.create({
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
          },
          include: {
            cnpjStatus: true
          }
        });

        const response = await request(app.getHttpServer())
          .delete(`/corporate/governance/${governanceToDelete.idNav}`)
          .set('Authorization', token);

        expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      });
    });

    describe('error case', () => {
      it('should return an error when governance id not found', async () => {
        const INVALID_GOVERNANCE_ID = randomUUID();

        const response = await request(app.getHttpServer())
          .delete(`/corporate/governance/${INVALID_GOVERNANCE_ID}`)
          .set('Authorization', token);

        expect(response.body).toEqual({
          error: 'Not Found',
          message: `Governance with id = ${INVALID_GOVERNANCE_ID} not found`,
          statusCode: HttpStatus.NOT_FOUND
        });
      });
    });
  });
});
