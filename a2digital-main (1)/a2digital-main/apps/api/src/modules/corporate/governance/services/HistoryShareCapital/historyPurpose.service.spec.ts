import { randomInt, randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { NotFoundException } from '@nestjs/common';
import { type Governance, type HistoryShareCapital, ShareCapitalType, type User } from 'database';
import type { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { StorageService, type SuccessResponse } from 'storage';
import { ESortTypes } from '../../enums/SortTypes.enum';
import { FakeGovernancesRepository } from '../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import { FakeHistoryShareCapitalRepository } from '../../repositories/HistoryShareCapitalRepository/fakes/historyShareCapital.respository.fake';
import { HistoryShareCapitalService } from './historyShareCapital.service';

const file = '' as unknown as Express.Multer.File;
const containerName = 'governance-';

describe('HistoryShareCapital', () => {
  let fakeHistoryShareCapitalsRepository: FakeHistoryShareCapitalRepository;
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let storageService: StorageService;
  let fakeDocumentsRepository: FakeDocumentsRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let historyShareCapitalService: HistoryShareCapitalService;
  let fakeCompaniesRepository: FakeCompaniesRepository;

  let governanceData: Governance;
  let userData: User;
  let historyShareCapitalData: HistoryShareCapital;
  let fileData: SuccessResponse;

  beforeEach(async () => {
    fakeHistoryShareCapitalsRepository = new FakeHistoryShareCapitalRepository();
    fakeGovernancesRepository = new FakeGovernancesRepository();
    storageService = new StorageService();
    fakeDocumentsRepository = new FakeDocumentsRepository();
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);

    historyShareCapitalService = new HistoryShareCapitalService(
      fakeHistoryShareCapitalsRepository,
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

    historyShareCapitalData = await fakeHistoryShareCapitalsRepository.create({
      holdedStock: randomInt(300),
      stock: randomInt(300),
      type: 'POSITIVE',
      value: randomInt(300),
      createdAt: new Date(),
      createdBy: governanceData.createdBy,
      governanceId: governanceData.id,
      operatedAt: new Date()
    });
  });

  describe('listByGovernanceId', () => {
    describe('success case', () => {
      it('should be able to list by governance id', async () => {
        const historyShareCapitals = await historyShareCapitalService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyShareCapitals).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              amount: historyShareCapitalData.amount,
              shareCapitalType: historyShareCapitalData.shareCapitalType,
              stock: historyShareCapitalData.stock,
              holdedStock: historyShareCapitalData.holdedStock,
              governanceId: governanceData.id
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
          await historyShareCapitalService.listByGovernanceId({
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

        const historyShareCapitalDocument = await historyShareCapitalService.uploadDocument({
          cnpj: governanceData.cnpj,
          file: file,
          idNav: historyShareCapitalData.idNav
        });

        const document = await fakeDocumentsRepository.findById(historyShareCapitalDocument.id);

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + governanceData.cnpj);

        expect(createDocumentSpy).toHaveBeenCalledTimes(1);
        expect(createDocumentSpy).toHaveBeenCalledWith({
          url: fileData.fileName
        });

        expect(document).toStrictEqual(
          expect.objectContaining({
            idNav: historyShareCapitalDocument.id,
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
          await historyShareCapitalService.uploadDocument({
            cnpj: governanceData.cnpj,
            file: file,
            idNav: INVALID_HISTORY_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History share capital with id = ${INVALID_HISTORY_ID} not found`
          );
        }
      });
    });
  });

  describe('create', () => {
    const request = {
      operatedAt: new Date(),
      type: ShareCapitalType.POSITIVE,
      value: randomInt(300),
      stock: randomInt(300),
      holdedStock: randomInt(300),
      governanceId: randomInt(20),
      createdBy: randomInt(20)
    };

    describe('success case', () => {
      it('should be possible to create a new history', async () => {
        const historyShareCapital = await historyShareCapitalService.create(request);

        expect(historyShareCapital).toStrictEqual(
          expect.objectContaining({
            amount: request.value,
            shareCapitalType: request.type,
            stock: request.stock,
            holdedStock: request.holdedStock
          })
        );
      });
    });
  });

  describe('update', () => {
    const request = {
      amount: randomInt(300),
      stock: randomInt(300),
      holded_stock: randomInt(300),
      type: ShareCapitalType.POSITIVE,
      operated_at: new Date()
    };

    describe('success case', () => {
      it('should be possible to update a history address', async () => {
        await historyShareCapitalService.update({
          ...request,
          id: historyShareCapitalData.idNav,
          userId: userData.idNav
        });

        const historyShareCapitals = await historyShareCapitalService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyShareCapitals).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              amount: request.amount,
              shareCapitalType: request.type,
              holdedStock: request['holded_stock'],
              stock: request.stock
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
          await historyShareCapitalService.update({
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
});
