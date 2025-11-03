import { randomInt, randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { NotFoundException } from '@nestjs/common';
import type { City, Governance, HistoryGovernanceBranch, User } from 'database';
import { FakeCitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/fakes/FakeCities.repository';
import type { FakeStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/fakes/FakeStates.repository';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { StorageService, type SuccessResponse } from 'storage';
import { ESortTypes } from '../../enums/SortTypes.enum';
import { FakeGovernancesRepository } from '../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import { FakeHistoryBranchRepository } from '../../repositories/HistoryGovernanceBranchRepository/fakes/historyBranches.respository.fake';
import { HistoryGovernanceBranchService } from './historyGovernanceBranch.service';

const file = '' as unknown as Express.Multer.File;
const containerName = 'governance-';

describe('HistoryBranch', () => {
  let fakeHistoryBranchesRepository: FakeHistoryBranchRepository;
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let fakeDocumentsRepository: FakeDocumentsRepository;
  let fakeCitiesRepository: FakeCitiesRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let fakeStatesRepository: FakeStatesRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let historyBranchService: HistoryGovernanceBranchService;
  let storageService: StorageService;

  let governanceData: Governance;
  let userData: User;
  let historyBranchData: HistoryGovernanceBranch;
  let cityData: City;
  let fileData: SuccessResponse;

  beforeEach(async () => {
    fakeHistoryBranchesRepository = new FakeHistoryBranchRepository();
    fakeGovernancesRepository = new FakeGovernancesRepository();
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    storageService = new StorageService();
    fakeDocumentsRepository = new FakeDocumentsRepository();
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);

    historyBranchService = new HistoryGovernanceBranchService(
      fakeHistoryBranchesRepository,
      fakeGovernancesRepository,
      fakeDocumentsRepository,
      fakeCitiesRepository,
      fakeUsersRepository,
      storageService
    );

    fileData = {
      id: faker.string.uuid(),
      fileName: faker.word.words(1),
      fileExtension: 'png',
      url: faker.internet.url()
    };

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
      companyId: randomInt(20),
      companyTypeId: randomInt(20),
      createdBy: randomInt(20),
      cityId: randomInt(20),
      countryId: randomInt(20),
      stateId: randomInt(20)
    });

    userData = await fakeUsersRepository.create({
      companyId: randomInt(20),
      email: randomUUID(),
      name: randomUUID(),
      role: 'ADMIN',
      type: 'A2'
    });

    cityData = await fakeCitiesRepository.create({
      name: randomUUID(),
      stateId: randomInt(20)
    });

    historyBranchData = await fakeHistoryBranchesRepository.create({
      activities: '',
      address: '',
      cityId: cityData.id,
      cnpj: '',
      complement: '',
      constitutionAt: new Date(),
      nire: '',
      registrationAt: new Date(),
      zipcode: '',
      createdAt: new Date(),
      createdBy: userData.id,
      governanceId: governanceData.id
    });
  });

  describe('listByGovernanceId', () => {
    describe('success case', () => {
      it('should be able to list by governance id', async () => {
        const historyBranches = await historyBranchService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          constitutionAt: ESortTypes.ASC
        });

        expect(historyBranches).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              cnpj: historyBranchData.cnpj,
              address: historyBranchData.address,
              complement: historyBranchData.complement,
              zipcode: historyBranchData.zipcode
            })
          ])
        );
      });
    });

    describe('error case', () => {
      it('should throw an error when a governance is not found', async () => {
        const INVALID_GOVERNANCE_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyBranchService.listByGovernanceId({
            governanceId: INVALID_GOVERNANCE_ID,
            createdAt: ESortTypes.ASC,
            constitutionAt: ESortTypes.ASC
          });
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

  describe('uploadDocument', () => {
    describe('success case', () => {
      it('should be possible to upload a document for a history Branch', async () => {
        const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
        uploadFileMock.mockResolvedValue(fileData);

        const createDocumentSpy = jest.spyOn(fakeDocumentsRepository, 'create');

        const historyBranchDocument = await historyBranchService.uploadDocument({
          cnpj: governanceData.cnpj,
          file: file,
          idNav: historyBranchData.idNav
        });

        const document = await fakeDocumentsRepository.findById(historyBranchDocument.id);

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + governanceData.cnpj);

        expect(createDocumentSpy).toHaveBeenCalledTimes(1);
        expect(createDocumentSpy).toHaveBeenCalledWith({
          url: fileData.fileName
        });

        expect(document).toStrictEqual(
          expect.objectContaining({
            idNav: historyBranchDocument.id,
            url: fileData.fileName
          })
        );
      });
    });

    describe('error case', () => {
      it('it should throw an error when a history not found', async () => {
        const INVALID_HISTORY_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyBranchService.uploadDocument({
            cnpj: governanceData.cnpj,
            file: file,
            idNav: INVALID_HISTORY_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History branch with id = ${INVALID_HISTORY_ID} not found`
          );
        }
      });
    });
  });

  describe('create', () => {
    const request = {
      operatedAt: new Date(),
      cnpj: 'new cnpj',
      nire: 'new nire',
      address: 'new address',
      complement: 'new complement',
      zipCode: 'new zip code',
      activities: 'new purpose',
      governanceId: randomInt(20),
      createdBy: randomInt(20)
    };

    describe('success case', () => {
      it('should be possible to create a new history', async () => {
        const historyBranch = await historyBranchService.create({
          ...request,
          cityId: cityData.idNav
        });

        expect(historyBranch).toStrictEqual(
          expect.objectContaining({
            cnpj: request.cnpj,
            nire: request.nire,
            address: request.address,
            complement: request.complement,
            zipcode: request.zipCode,
            purpose: request.activities
          })
        );
      });
    });

    describe('error case', () => {
      it('should throw an error when city is not found', async () => {
        const INVALID_CITY_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyBranchService.create({ ...request, cityId: INVALID_CITY_ID });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty('message', `City with id = ${INVALID_CITY_ID} not found`);
        }
      });
    });
  });

  describe('update', () => {
    const request = {
      operated_at: new Date(),
      cnpj: 'new cnpj',
      constitution_at: new Date(),
      registration_at: new Date(),
      address: 'new address',
      complement: 'new complement',
      zip_code: 'new zip code',
      activities: 'new purpose'
    };

    describe('success case', () => {
      it('should be possible to update a history branch', async () => {
        await historyBranchService.update({
          ...request,
          id: historyBranchData.idNav,
          city_id: cityData.idNav,
          userId: userData.idNav
        });

        const historyBranches = await fakeHistoryBranchesRepository.listByGovernanceId({
          governanceId: governanceData.id,
          createdAt: ESortTypes.ASC,
          constitutionAt: ESortTypes.ASC
        });

        expect(historyBranches).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              cnpj: request.cnpj,
              address: request.address,
              complement: request.complement,
              zipcode: request['zip_code'],
              purpose: request.activities
            })
          ])
        );
      });
    });

    describe('error cases', () => {
      it('should throw an error when a history is not found', async () => {
        const INVALID_HISTORY_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyBranchService.update({
            ...request,
            id: INVALID_HISTORY_ID,
            city_id: cityData.idNav,
            userId: userData.idNav
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History with id = ${INVALID_HISTORY_ID} not found`
          );
        }
      });

      it('should throw an error when an user is not found', async () => {
        const INVALID_CITY_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyBranchService.update({
            ...request,
            id: historyBranchData.idNav,
            city_id: INVALID_CITY_ID,
            userId: userData.idNav
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty('message', `City with id = ${INVALID_CITY_ID} not found`);
        }
      });

      it('should throw an error when an user is not found', async () => {
        const INVALID_USER_ID = randomUUID();

        try {
          await historyBranchService.update({
            ...request,
            id: historyBranchData.idNav,
            city_id: cityData.idNav,
            userId: INVALID_USER_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty('message', `User with id = ${INVALID_USER_ID} not found`);
        }
      });
    });
  });
});
