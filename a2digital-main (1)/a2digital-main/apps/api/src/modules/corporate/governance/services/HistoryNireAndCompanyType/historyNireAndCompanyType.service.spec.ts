import { randomInt, randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { NotFoundException } from '@nestjs/common';
import type { CompanyType, Governance, HistoryCompanyType, HistoryNire, User } from 'database';
import type { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { StorageService, type SuccessResponse } from 'storage';
import { ESortTypes } from '../../enums/SortTypes.enum';
import { FakeGovernancesRepository } from '../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import { FakeHistoryNireAndCompanyTypeRepository } from '../../repositories/HistoryNireAndCompanyTypeRepository/fakes/historyNireAndCompanyType.respository.fake';
import { HistoryNireAndCompanyTypeService } from './historyNireAndCompanyType.service';

const file = '' as unknown as Express.Multer.File;
const containerName = 'governance-';

describe('HistoryNireAndCompanyType', () => {
  let fakeHistoryNireAndCompanyTypeRepository: FakeHistoryNireAndCompanyTypeRepository;
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let fakeDocumentsRepository: FakeDocumentsRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let storageService: StorageService;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let historyNireAndCompanyTypeService: HistoryNireAndCompanyTypeService;

  let governanceData: Governance;
  let userData: User;
  let historyNireData: HistoryNire;
  let historyCompanyTypeData: HistoryCompanyType & { companyType: CompanyType };
  let fileData: SuccessResponse;

  beforeEach(async () => {
    fakeHistoryNireAndCompanyTypeRepository = new FakeHistoryNireAndCompanyTypeRepository();
    fakeGovernancesRepository = new FakeGovernancesRepository();
    storageService = new StorageService();
    fakeDocumentsRepository = new FakeDocumentsRepository();
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);

    historyNireAndCompanyTypeService = new HistoryNireAndCompanyTypeService(
      fakeHistoryNireAndCompanyTypeRepository,
      fakeGovernancesRepository,
      fakeDocumentsRepository,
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
      companyTypeId: randomInt(20),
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
      cnpjStatusId: randomInt(20),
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

    const historyNireAndCompanyType = await fakeHistoryNireAndCompanyTypeRepository.create({
      companyType: randomUUID(),
      nire: randomUUID(),
      operatedAt: new Date(),
      createdAt: new Date(),
      createdBy: userData.id,
      governanceId: governanceData.id
    });

    historyNireData = historyNireAndCompanyType.historyNire;
    historyCompanyTypeData = historyNireAndCompanyType.historyCompanyType;
  });

  describe('listByGovernanceId', () => {
    describe('success case', () => {
      it('should be able to list by governance id', async () => {
        const historyNires = await historyNireAndCompanyTypeService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyNires).toStrictEqual({
          historyNire: expect.arrayContaining([
            expect.objectContaining({
              nire: historyNireData.nire
            })
          ]),
          historyCompanyType: expect.arrayContaining([
            expect.objectContaining({
              companyType: expect.objectContaining({
                title: historyCompanyTypeData.companyType.title
              })
            })
          ])
        });
      });
    });

    describe('error case', () => {
      it('should throw an error when a governance is not found', async () => {
        const INVALID_GOVERNANCE_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyNireAndCompanyTypeService.listByGovernanceId({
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
      it('should be possible to upload a document for a history Nire', async () => {
        const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
        uploadFileMock.mockResolvedValue(fileData);

        const createDocumentSpy = jest.spyOn(fakeDocumentsRepository, 'create');

        const historyNireDocument = await historyNireAndCompanyTypeService.uploadDocument({
          cnpj: governanceData.cnpj,
          file: file,
          idNav: historyNireData.idNav
        });

        const document = await fakeDocumentsRepository.findById(historyNireDocument.id);

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + governanceData.cnpj);

        expect(createDocumentSpy).toHaveBeenCalledTimes(1);
        expect(createDocumentSpy).toHaveBeenCalledWith({
          url: fileData.fileName
        });

        expect(document).toStrictEqual(
          expect.objectContaining({
            idNav: historyNireDocument.id,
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
          await historyNireAndCompanyTypeService.uploadDocument({
            cnpj: governanceData.cnpj,
            file: file,
            idNav: INVALID_HISTORY_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History nire or company type with id = ${INVALID_HISTORY_ID} not found`
          );
        }
      });
    });
  });

  describe('create', () => {
    const request = {
      operatedAt: new Date(),
      nire: 'new nire',
      companyType: randomUUID(),
      governanceId: randomInt(20),
      createdBy: randomInt(20)
    };

    describe('success case', () => {
      it('should be possible to create a new history', async () => {
        const historyNire = await historyNireAndCompanyTypeService.create(request);

        expect(historyNire).toStrictEqual(
          expect.objectContaining({
            historyNire: expect.objectContaining({
              nire: request.nire
            }),
            historyCompanyType: expect.objectContaining({
              companyType: expect.objectContaining({
                title: request.companyType
              })
            })
          })
        );
      });
    });
  });

  describe('update', () => {
    const request = {
      operated_at: new Date(),
      nire: 'nire updated',
      company_type: randomUUID()
    };

    describe('success case', () => {
      it('should be possible to update a history branch', async () => {
        await historyNireAndCompanyTypeService.update({
          ...request,
          nire_id: historyNireData.idNav,
          company_type_id: historyCompanyTypeData.idNav,
          userId: userData.idNav
        });

        const historyNireAndCompanyType =
          await fakeHistoryNireAndCompanyTypeRepository.listByGovernanceId({
            governanceId: governanceData.id,
            createdAt: ESortTypes.ASC,
            operatedAt: ESortTypes.ASC
          });

        expect(historyNireAndCompanyType).toStrictEqual({
          historyNire: expect.arrayContaining([
            expect.objectContaining({
              nire: request.nire
            })
          ]),
          historyCompanyType: expect.arrayContaining([
            expect.objectContaining({
              companyType: expect.objectContaining({
                title: request['company_type']
              })
            })
          ])
        });
      });
    });

    describe('error cases', () => {
      it('should throw an error when a history nire is not found', async () => {
        const INVALID_HISTORY_NIRE_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyNireAndCompanyTypeService.update({
            ...request,
            nire_id: INVALID_HISTORY_NIRE_ID,
            company_type_id: historyCompanyTypeData.idNav,
            userId: userData.idNav
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History nire with id = ${INVALID_HISTORY_NIRE_ID} not found`
          );
        }
      });

      it('should throw an error when a history company type is not found', async () => {
        const INVALID_HISTORY_COMPANY_TYPE_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyNireAndCompanyTypeService.update({
            ...request,
            nire_id: historyNireData.idNav,
            company_type_id: INVALID_HISTORY_COMPANY_TYPE_ID,
            userId: userData.idNav
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History company type with id = ${INVALID_HISTORY_COMPANY_TYPE_ID} not found`
          );
        }
      });

      it('should throw an error when an user is not found', async () => {
        const INVALID_USER_ID = randomUUID();

        try {
          await historyNireAndCompanyTypeService.update({
            ...request,
            nire_id: historyNireData.idNav,
            company_type_id: historyCompanyTypeData.idNav,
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
