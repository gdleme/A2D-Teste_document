import { randomInt, randomUUID } from 'crypto';
import { ConflictException, NotFoundException } from '@nestjs/common';
import type { Company, Governance, User } from 'database';
import { FakeCitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/fakes/FakeCities.repository';
import { FakeCountriesRepository } from 'src/modules/addresses/repositories/CountriesRepository/fakes/FakeCountries.repository';
import { FakeStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/fakes/FakeStates.repository';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { SerProService } from 'src/modules/serPro/serpro.service';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { FakeCnaeRepository } from '../../repositories/CNAERepository';
import { FakeCnpjStatusRepository } from '../../repositories/CNPJStatusRepository';
import { FakeCompanyTypeRepository } from '../../repositories/CompanyTypeRepository';
import { FakeGovernancesRepository } from '../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import { GovernanceService } from './governance.service';

describe('Governance', () => {
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeCitiesRepository: FakeCitiesRepository;
  let fakeStatesRepository: FakeStatesRepository;
  let fakeCountriesRepository: FakeCountriesRepository;
  let fakeCnaeRepository: FakeCnaeRepository;
  let fakeCnpjStatusRepository: FakeCnpjStatusRepository;
  let fakeCompanyTypeRepository: FakeCompanyTypeRepository;
  let fakeUsersRepository: FakeUsersRepository;

  let governanceService: GovernanceService;
  let serProService: SerProService;

  let governanceData: Governance;
  let userDataA2: User;
  let userDataCustomer: User;
  let companyData: Company;
  const serProData = {
    ni: randomUUID(),
    establishmentType: randomUUID(),
    tradeName: randomUUID(),
    fantasyName: randomUUID(),
    registrationStatus: {
      code: randomUUID(),
      date: randomUUID(),
      reason: randomUUID()
    },
    legalNature: {
      code: randomUUID(),
      description: randomUUID()
    },
    incorporationDate: randomUUID(),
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
    authorizedCapital: randomUUID(),
    size: randomUUID(),
    specialSituation: randomUUID(),
    specialSituationDate: randomUUID(),
    administrators: []
  };

  beforeEach(async () => {
    fakeGovernancesRepository = new FakeGovernancesRepository();
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    fakeStatesRepository = new FakeStatesRepository(fakeCitiesRepository);
    fakeCountriesRepository = new FakeCountriesRepository(fakeStatesRepository);
    fakeCnaeRepository = new FakeCnaeRepository();
    fakeCnpjStatusRepository = new FakeCnpjStatusRepository();
    fakeCompanyTypeRepository = new FakeCompanyTypeRepository();
    serProService = new SerProService();

    governanceService = new GovernanceService(
      fakeGovernancesRepository,
      fakeCompaniesRepository,
      fakeCitiesRepository,
      fakeStatesRepository,
      fakeCountriesRepository,
      fakeUsersRepository,
      serProService,
      fakeCnaeRepository,
      fakeCnpjStatusRepository,
      fakeCompanyTypeRepository
    );

    companyData = await fakeCompaniesRepository.create({
      document: randomUUID(),
      externalId: randomUUID(),
      name: randomUUID()
    });

    governanceData = await fakeGovernancesRepository.create({
      administrators: [],
      cnaeIds: [],
      cnpjStatusId: randomInt(20),
      company: {
        address: {
          city: {
            code: randomUUID(),
            description: randomUUID()
          },
          complement: randomUUID(),
          country: {
            code: randomUUID(),
            description: randomUUID()
          },
          neighborhood: randomUUID(),
          number: randomUUID(),
          state: randomUUID(),
          street: randomUUID(),
          streetType: randomUUID(),
          zipCode: randomUUID()
        },
        administrators: [],
        authorizedCapital: randomUUID(),
        email: 'email@email.com',
        establishmentType: 'Loja',
        fantasyName: randomUUID(),
        incorporationDate: new Date().toISOString(),
        jurisdictionCity: {
          code: randomUUID(),
          description: randomUUID()
        },
        legalNature: {
          code: randomUUID(),
          description: randomUUID()
        },
        mainCnae: {
          code: randomUUID(),
          description: randomUUID()
        },
        ni: randomUUID(),
        phones: [
          {
            areaCode: '00',
            number: randomUUID()
          }
        ],
        registrationStatus: {
          code: randomUUID(),
          date: new Date().toISOString(),
          reason: randomUUID()
        },
        size: randomUUID(),
        specialSituation: randomUUID(),
        specialSituationDate: randomUUID(),
        tradeName: randomUUID(),
        secondaryCnaes: []
      },
      companyId: companyData.id,
      companyTypeId: randomInt(20),
      createdBy: randomInt(20),
      cityId: randomInt(20),
      countryId: randomInt(20),
      stateId: randomInt(20)
    });

    userDataA2 = await fakeUsersRepository.create({
      companyId: companyData.id,
      email: randomUUID(),
      name: randomUUID(),
      role: 'ADMIN',
      type: 'A2'
    });

    userDataCustomer = await fakeUsersRepository.create({
      companyId: companyData.id,
      email: randomUUID(),
      name: randomUUID(),
      role: 'ADMIN',
      type: 'CUSTOMER'
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    describe('success case', () => {
      it('should be able to create a governance by company id', async () => {
        jest.spyOn(serProService, 'execute').mockResolvedValue(serProData);

        const governances = await governanceService.create({
          cnpj: serProData.ni,
          netOfficeClientId: companyData.idNav,
          user: {
            email: userDataA2.email,
            idNav: userDataA2.idNav,
            role: userDataA2.role,
            type: userDataA2.type
          }
        });

        expect(governances).toStrictEqual(
          expect.objectContaining({
            address: `${serProData.address.streetType} ${serProData.address.street}, ${serProData.address.number} - ${serProData.address.neighborhood}`,
            cnpj: serProData.ni,
            complement: serProData.address.complement,
            createdBy: userDataA2.id,
            legalName: serProData.tradeName,
            ownerId: companyData.id,
            zipcode: serProData.address.zipCode
          })
        );
      });

      it('should be able to create a governance by company external id', async () => {
        jest.spyOn(serProService, 'execute').mockResolvedValue(serProData);

        const governances = await governanceService.create({
          cnpj: serProData.ni,
          netOfficeClientId: companyData.externalId,
          user: {
            email: userDataA2.email,
            idNav: userDataA2.idNav,
            role: userDataA2.role,
            type: userDataA2.type
          }
        });

        expect(governances).toStrictEqual(
          expect.objectContaining({
            address: `${serProData.address.streetType} ${serProData.address.street}, ${serProData.address.number} - ${serProData.address.neighborhood}`,
            cnpj: serProData.ni,
            complement: serProData.address.complement,
            createdBy: userDataA2.id,
            legalName: serProData.tradeName,
            ownerId: companyData.id,
            zipcode: serProData.address.zipCode
          })
        );
      });
    });

    describe('error case', () => {
      it('should throw an error when a company is not found', async () => {
        const INVALID_COMPANY_ID = randomUUID();

        expect.assertions(2);

        try {
          await governanceService.create({
            cnpj: serProData.ni,
            netOfficeClientId: INVALID_COMPANY_ID,
            user: {
              email: userDataA2.email,
              idNav: userDataA2.idNav,
              role: userDataA2.role,
              type: userDataA2.type
            }
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `NetOffice client with id = ${INVALID_COMPANY_ID} not found`
          );
        }
      });

      it('should throw an error when a governance already exists', async () => {
        expect.assertions(2);

        try {
          await governanceService.create({
            cnpj: governanceData.cnpj,
            netOfficeClientId: companyData.idNav,
            user: {
              email: userDataA2.email,
              idNav: userDataA2.idNav,
              role: userDataA2.role,
              type: userDataA2.type
            }
          });
        } catch (error) {
          expect(error).toBeInstanceOf(ConflictException);
          expect(error).toHaveProperty(
            'message',
            `Governance with cnpj = ${governanceData.cnpj} already exists`
          );
        }
      });
    });

    it('should throw an error when ser pro not found a company', async () => {
      jest.spyOn(serProService, 'execute').mockResolvedValue(null);

      expect.assertions(2);

      try {
        await governanceService.create({
          cnpj: serProData.ni,
          netOfficeClientId: companyData.idNav,
          user: {
            email: userDataA2.email,
            idNav: userDataA2.idNav,
            role: userDataA2.role,
            type: userDataA2.type
          }
        });
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          `Company in serpro with cnpj = ${serProData.ni} not found`
        );
      }
    });

    it('should throw an error when a user nor found', async () => {
      const INVALID_USER_ID = randomUUID();

      expect.assertions(2);

      try {
        await governanceService.create({
          cnpj: serProData.ni,
          netOfficeClientId: companyData.idNav,
          user: {
            email: userDataA2.email,
            idNav: INVALID_USER_ID,
            role: userDataA2.role,
            type: userDataA2.type
          }
        });
      } catch (error) {
        expect(error).toHaveProperty('message', `User with id = ${INVALID_USER_ID} not found`);
        expect(error).toBeInstanceOf(NotFoundException);
      }
    });
  });

  describe('list', () => {
    describe('success cases', () => {
      it('should return a all governances when the type user is a2', async () => {
        const findCompanyByIdSpy = jest.spyOn(fakeCompaniesRepository, 'findByUserId');

        const governances = await governanceService.list({
          userId: userDataA2.idNav
        });

        expect(findCompanyByIdSpy).not.toHaveBeenCalled();

        expect(governances).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              cnpj: governanceData.cnpj,
              legalName: governanceData.legalName
            })
          ])
        );
      });

      it('should return a all governances from a company when the type user is customer', async () => {
        const findCompanyByIdSpy = jest.spyOn(fakeCompaniesRepository, 'findByUserId');

        const governances = await governanceService.list({
          userId: userDataCustomer.idNav
        });

        expect(findCompanyByIdSpy).toHaveBeenCalledTimes(1);

        expect(governances).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              cnpj: governanceData.cnpj,
              legalName: governanceData.legalName
            })
          ])
        );
      });
    });

    describe('error cases', () => {
      it('should throw when an user is not found', async () => {
        const INVALID_USER_ID = randomUUID();

        expect.assertions(2);

        try {
          await governanceService.list({
            userId: INVALID_USER_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty('message', `User with id = ${INVALID_USER_ID} not found`);
        }
      });

      it('should throw when a company is not found', async () => {
        const userWithoutCompany = await fakeUsersRepository.create({
          companyId: randomInt(20, 30),
          email: randomUUID(),
          name: randomUUID(),
          role: 'ADMIN',
          type: 'CUSTOMER'
        });

        expect.assertions(2);

        try {
          await governanceService.list({
            userId: userWithoutCompany.idNav
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `User company with user id = ${userWithoutCompany.idNav} not found`
          );
        }
      });
    });
  });

  describe('findById', () => {
    describe('success case', () => {
      it('should be return a governance', async () => {
        const governance = await governanceService.findById(governanceData.idNav);

        expect(governance).toStrictEqual(
          expect.objectContaining({
            cnpj: governanceData.cnpj,
            legalName: governanceData.legalName
          })
        );
      });
    });

    describe('error case', () => {
      it('should throw when a governance is not found', async () => {
        const INVALID_GOVERNANCE_ID = randomUUID();

        expect.assertions(2);

        try {
          await governanceService.findById(INVALID_GOVERNANCE_ID);
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `Governance with id = ${INVALID_GOVERNANCE_ID} not found`
          );
        }
      });
    });
  });

  describe('findByIdWithHistory', () => {
    describe('success case', () => {
      it('should be return a governance', async () => {
        const governance = await governanceService.findById(governanceData.idNav);

        expect(governance).toStrictEqual(
          expect.objectContaining({
            cnpj: governanceData.cnpj,
            legalName: governanceData.legalName
          })
        );
      });
    });

    describe('error case', () => {
      it('should throw when a governance is not found', async () => {
        const INVALID_GOVERNANCE_ID = randomUUID();

        expect.assertions(2);

        try {
          await governanceService.findById(INVALID_GOVERNANCE_ID);
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `Governance with id = ${INVALID_GOVERNANCE_ID} not found`
          );
        }
      });
    });
  });

  describe('listCnpj', () => {
    describe('success case', () => {
      it('should return a list of cnpjs', async () => {
        const cnpjs = await governanceService.listCnpj({ userId: userDataA2.idNav });

        expect(cnpjs).toStrictEqual(
          expect.arrayContaining([
            {
              cnpj: governanceData.cnpj,
              idNav: governanceData.idNav
            }
          ])
        );
      });
    });

    describe('error cases', () => {
      it('should throw when a user is not found', async () => {
        const INVALID_USER_ID = randomUUID();

        expect.assertions(2);

        try {
          await governanceService.list({
            userId: INVALID_USER_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty('message', `User with id = ${INVALID_USER_ID} not found`);
        }
      });

      it('should throw when a company is not found', async () => {
        const userWithoutCompany = await fakeUsersRepository.create({
          companyId: randomInt(20, 30),
          email: randomUUID(),
          name: randomUUID(),
          role: 'ADMIN',
          type: 'CUSTOMER'
        });

        expect.assertions(2);

        try {
          await governanceService.list({
            userId: userWithoutCompany.idNav
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `User company with user id = ${userWithoutCompany.idNav} not found`
          );
        }
      });
    });
  });

  describe('delete', () => {
    describe('success case', () => {
      it('should delete a governance', async () => {
        await governanceService.delete(governanceData.idNav);

        const governance = await fakeGovernancesRepository.findById(governanceData.idNav);

        expect(governance).toBeNull();
      });
    });

    describe('error case', () => {
      it('should throw when a governance is not found', async () => {
        const INVALID_GOVERNANCE_ID = randomUUID();

        expect.assertions(2);

        try {
          await governanceService.delete(INVALID_GOVERNANCE_ID);
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `Governance with id = ${INVALID_GOVERNANCE_ID} not found`
          );
        }
      });
    });
  });
});
