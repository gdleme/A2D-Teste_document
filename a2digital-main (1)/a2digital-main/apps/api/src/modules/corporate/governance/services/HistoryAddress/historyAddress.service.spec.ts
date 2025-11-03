import { randomInt, randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { NotFoundException } from '@nestjs/common';
import type { City, Governance, HistoryAddress, User } from 'database';
import { FakeCitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/fakes/FakeCities.repository';
import type { FakeStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/fakes/FakeStates.repository';
import type { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { StorageService, type SuccessResponse } from 'storage';
import { ESortTypes } from '../../enums/SortTypes.enum';
import { FakeGovernancesRepository } from '../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import { FakeHistoryAddressRepository } from '../../repositories/HistoryAddressRepository/fakes/historyAddress.respository.fake';
import { HistoryAddressService } from './historyAddress.service';

const file = '' as unknown as Express.Multer.File;
const containerName = 'governance-';

describe('HistoryAddress', () => {
  let fakeHistoryAddressesRepository: FakeHistoryAddressRepository;
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let storageService: StorageService;
  let fakeDocumentsRepository: FakeDocumentsRepository;
  let fakeCitiesRepository: FakeCitiesRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let fakeStatesRepository: FakeStatesRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let historyAddressService: HistoryAddressService;

  let governanceData: Governance;
  let userData: User;
  let cityData: City;
  let historyAddressData: HistoryAddress;
  let fileData: SuccessResponse;

  beforeEach(async () => {
    fakeHistoryAddressesRepository = new FakeHistoryAddressRepository();
    fakeGovernancesRepository = new FakeGovernancesRepository();
    storageService = new StorageService();
    fakeDocumentsRepository = new FakeDocumentsRepository();
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);

    historyAddressService = new HistoryAddressService(
      fakeHistoryAddressesRepository,
      fakeGovernancesRepository,
      fakeDocumentsRepository,
      fakeCitiesRepository,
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
      stateId: randomInt(20),
      createdAt: new Date(),
      updatedAt: new Date()
    });

    historyAddressData = await fakeHistoryAddressesRepository.create({
      address: governanceData.address,
      cityId: governanceData.cityId,
      complement: governanceData.complement,
      createdAt: new Date(),
      createdBy: governanceData.createdBy,
      governanceId: governanceData.id,
      operatedAt: new Date(),
      zipcode: governanceData.zipcode
    });
  });

  describe('listByGovernanceId', () => {
    describe('success case', () => {
      it('should be able to list by governance id', async () => {
        const historyAddresses = await historyAddressService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyAddresses).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              governanceId: governanceData.id,
              address: historyAddressData.address,
              cityId: historyAddressData.cityId,
              complement: historyAddressData.complement,
              createdBy: historyAddressData.createdBy,
              zipcode: historyAddressData.zipcode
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
          await historyAddressService.listByGovernanceId({
            governanceId: INVALID_GOVERNANCE_ID,
            createdAt: ESortTypes.ASC,
            operatedAt: ESortTypes.ASC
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
      it('should be possible to upload a document for a history address', async () => {
        const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
        uploadFileMock.mockResolvedValue(fileData);

        const createDocumentSpy = jest.spyOn(fakeDocumentsRepository, 'create');

        const historyAddressDocument = await historyAddressService.uploadDocument({
          cnpj: governanceData.cnpj,
          file: file,
          idNav: historyAddressData.idNav
        });

        const document = await fakeDocumentsRepository.findById(historyAddressDocument.id);

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + governanceData.cnpj);

        expect(createDocumentSpy).toHaveBeenCalledTimes(1);
        expect(createDocumentSpy).toHaveBeenCalledWith({
          url: fileData.fileName
        });

        expect(document).toStrictEqual(
          expect.objectContaining({
            idNav: historyAddressDocument.id,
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
          await historyAddressService.uploadDocument({
            cnpj: governanceData.cnpj,
            file: file,
            idNav: INVALID_HISTORY_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History address with id = ${INVALID_HISTORY_ID} not found`
          );
        }
      });
    });
  });

  describe('create', () => {
    const request = {
      operatedAt: new Date(),
      address: 'new address',
      complement: 'new complement',
      countryId: randomUUID(),
      governanceId: randomInt(20),
      createdBy: randomInt(20),
      stateId: randomUUID(),
      zipCode: randomUUID()
    };

    describe('success case', () => {
      it('should be possible to create a new history', async () => {
        const historyAddress = await historyAddressService.create({
          ...request,
          cityId: cityData.idNav
        });

        expect(historyAddress).toStrictEqual(
          expect.objectContaining({
            address: 'new address',
            complement: 'new complement'
          })
        );
      });
    });

    describe('error case', () => {
      it('should throw an error when a city not found', async () => {
        const INVALID_CITY_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyAddressService.create({ ...request, cityId: INVALID_CITY_ID });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty('message', `City with id = ${INVALID_CITY_ID} not found`);
        }
      });
    });
  });

  describe('update', () => {
    describe('success case', () => {
      it('should be possible to update a history address', async () => {
        await historyAddressService.update({
          id: historyAddressData.idNav,
          operated_at: new Date(),
          address: 'address updated',
          complement: historyAddressData.complement,
          zip_code: 'zip code updated',
          city_id: cityData.idNav,
          userId: userData.idNav
        });

        const historyAddresses = await fakeHistoryAddressesRepository.listByGovernanceId({
          governanceId: governanceData.id,
          sortCreatedAt: ESortTypes.ASC,
          sortOperatedAt: ESortTypes.ASC
        });

        expect(historyAddresses).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              address: 'address updated',
              zipcode: 'zip code updated',
              complement: historyAddressData.complement
            })
          ])
        );
      });
    });

    describe('error cases', () => {
      it('should throw an error when a history is not found', async () => {
        const INVALID_HISTORY_ID = randomUUID();

        try {
          await historyAddressService.update({
            id: INVALID_HISTORY_ID,
            operated_at: new Date(),
            address: 'address updated',
            complement: historyAddressData.complement,
            zip_code: 'zip code updated',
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

      it('should throw an error when a city is not found', async () => {
        const INVALID_CITY_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyAddressService.update({
            id: historyAddressData.idNav,
            operated_at: new Date(),
            address: 'address updated',
            complement: historyAddressData.complement,
            zip_code: 'zip code updated',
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
          await historyAddressService.update({
            id: historyAddressData.idNav,
            operated_at: new Date(),
            address: 'address updated',
            complement: historyAddressData.complement,
            zip_code: 'zip code updated',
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
