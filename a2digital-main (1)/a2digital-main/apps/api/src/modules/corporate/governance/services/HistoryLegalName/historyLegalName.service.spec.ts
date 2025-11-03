import { randomInt, randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { NotFoundException } from '@nestjs/common';
import {
  type CnpjStatus,
  CnpjStatuses,
  type Governance,
  type HistoryCnpjStatus,
  type HistoryLegalName,
  type User
} from 'database';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { StorageService, type SuccessResponse } from 'storage';
import { ESortTypes } from '../../enums/SortTypes.enum';
import { FakeCnpjStatusRepository } from '../../repositories/CNPJStatusRepository';
import { FakeGovernancesRepository } from '../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import { FakeHistoryLegalNameRepository } from '../../repositories/HistoryLegalNameRepository/fakes/historyLegalName.respository.fake';
import { HistoryLegalNameService } from './historyLegalName.service';

const file = '' as unknown as Express.Multer.File;
const containerName = 'governance-';

describe('HistoryLegalName', () => {
  let fakeHistoryLegalNamesRepository: FakeHistoryLegalNameRepository;
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let fakeDocumentsRepository: FakeDocumentsRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let storageService: StorageService;
  let fakeCnpjStatusRepository: FakeCnpjStatusRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let historyLegalNameService: HistoryLegalNameService;

  let governanceData: Governance;
  let userData: User;
  let historyLegalNameData: HistoryLegalName;
  let historyCnpjStatusData: HistoryCnpjStatus & { cnpjStatus: CnpjStatus };
  let fileData: SuccessResponse;

  beforeEach(async () => {
    fakeHistoryLegalNamesRepository = new FakeHistoryLegalNameRepository();
    fakeGovernancesRepository = new FakeGovernancesRepository();
    storageService = new StorageService();
    fakeDocumentsRepository = new FakeDocumentsRepository();
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeCnpjStatusRepository = new FakeCnpjStatusRepository();

    historyLegalNameService = new HistoryLegalNameService(
      fakeHistoryLegalNamesRepository,
      fakeGovernancesRepository,
      fakeDocumentsRepository,
      fakeCnpjStatusRepository,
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

    const historyLegalNameAndCnpjStatus = await fakeHistoryLegalNamesRepository.create({
      cnpjStatus: 'ACTIVE',
      legalName: randomUUID(),
      operatedAt: new Date(),
      createdAt: new Date(),
      createdBy: userData.id,
      governanceId: governanceData.id
    });

    historyLegalNameData = historyLegalNameAndCnpjStatus.historyLegalName;
    historyCnpjStatusData = historyLegalNameAndCnpjStatus.historyCnpjStatus;
  });

  describe('listByGovernanceId', () => {
    describe('success case', () => {
      it('should be able to list by governance id', async () => {
        const historyLegalNames = await historyLegalNameService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyLegalNames).toStrictEqual({
          legalNames: expect.arrayContaining([
            expect.objectContaining({
              legalName: historyLegalNameData.legalName
            })
          ]),
          cnpjStatuses: expect.arrayContaining([
            expect.objectContaining({
              cnpjStatus: expect.objectContaining({
                title: historyCnpjStatusData.cnpjStatus.title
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
          await historyLegalNameService.listByGovernanceId({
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
      it('should be possible to upload a document for a history LegalName', async () => {
        const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
        uploadFileMock.mockResolvedValue(fileData);

        const createDocumentSpy = jest.spyOn(fakeDocumentsRepository, 'create');

        const historyLegalNameDocument = await historyLegalNameService.uploadDocument({
          cnpj: governanceData.cnpj,
          file: file,
          idNav: historyLegalNameData.idNav
        });

        const document = await fakeDocumentsRepository.findById(historyLegalNameDocument.id);

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + governanceData.cnpj);

        expect(createDocumentSpy).toHaveBeenCalledTimes(1);
        expect(createDocumentSpy).toHaveBeenCalledWith({
          url: fileData.fileName
        });

        expect(document).toStrictEqual(
          expect.objectContaining({
            idNav: historyLegalNameDocument.id,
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
          await historyLegalNameService.uploadDocument({
            cnpj: governanceData.cnpj,
            file: file,
            idNav: INVALID_HISTORY_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History legal name with id = ${INVALID_HISTORY_ID} not found`
          );
        }
      });
    });
  });

  describe('create', () => {
    const request = {
      operatedAt: new Date(),
      legalName: 'new legal name',
      cnpjStatus: CnpjStatuses.DEACTIVATED,
      governanceId: randomInt(20),
      createdBy: randomInt(20)
    };

    describe('success case', () => {
      it('should be possible to create a new history', async () => {
        const historyLegalName = await historyLegalNameService.create(request);

        expect(historyLegalName).toStrictEqual(
          expect.objectContaining({
            historyLegalName: expect.objectContaining({
              legalName: request.legalName
            }),
            historyCnpjStatus: expect.objectContaining({
              cnpjStatus: expect.objectContaining({
                title: request.cnpjStatus
              })
            })
          })
        );
      });
    });
  });

  describe('updateLegalName', () => {
    const request = {
      operated_at: new Date(),
      legal_name: 'legal name updated'
    };

    describe('success case', () => {
      it('should be possible to update a history branch', async () => {
        await historyLegalNameService.updateLegalName({
          ...request,
          id: historyLegalNameData.idNav,
          userId: userData.idNav
        });

        const historyLegalNames = await fakeHistoryLegalNamesRepository.listByGovernanceId({
          governanceId: governanceData.id,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyLegalNames).toStrictEqual(
          expect.objectContaining({
            legalNames: expect.arrayContaining([
              expect.objectContaining({
                legalName: request['legal_name']
              })
            ])
          })
        );
      });
    });

    describe('error cases', () => {
      it('should throw an error when a history is not found', async () => {
        const INVALID_HISTORY_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyLegalNameService.updateLegalName({
            ...request,
            id: INVALID_HISTORY_ID,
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
    });
  });

  describe('updateCnpjStatus', () => {
    const request = {
      operated_at: new Date(),
      status: CnpjStatuses.NULL
    };

    describe('success case', () => {
      it('should be possible to update a history branch', async () => {
        const CNPJ_STATUS_ID = randomInt(20);

        const findOrCreateCnpjStatus = jest
          .spyOn(fakeCnpjStatusRepository, 'findByOrCreate')
          .mockResolvedValue({
            id: CNPJ_STATUS_ID,
            idNav: randomUUID(),
            title: request.status,
            createdAt: new Date(),
            updatedAt: new Date()
          });

        await historyLegalNameService.updateCnpjStatus({
          ...request,
          id: historyCnpjStatusData.idNav,
          userId: userData.idNav
        });

        const historyLegalNames = await fakeHistoryLegalNamesRepository.listByGovernanceId({
          governanceId: governanceData.id,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(findOrCreateCnpjStatus).toHaveBeenCalledTimes(1);
        expect(findOrCreateCnpjStatus).toHaveBeenCalledWith(request.status);

        expect(historyLegalNames).toStrictEqual(
          expect.objectContaining({
            cnpjStatuses: expect.arrayContaining([
              expect.objectContaining({
                cnpjStatus: expect.objectContaining({
                  id: CNPJ_STATUS_ID
                })
              })
            ])
          })
        );
      });
    });

    describe('error cases', () => {
      it('should throw an error when a history is not found', async () => {
        const INVALID_HISTORY_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyLegalNameService.updateCnpjStatus({
            ...request,
            id: INVALID_HISTORY_ID,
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
        const INVALID_HISTORY_LEGAL_NAME_ID = randomUUID();

        expect.assertions(2);

        try {
          await historyLegalNameService.updateCnpjStatus({
            ...request,
            id: INVALID_HISTORY_LEGAL_NAME_ID,
            userId: randomUUID()
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History with id = ${INVALID_HISTORY_LEGAL_NAME_ID} not found`
          );
        }
      });
    });
  });
});
