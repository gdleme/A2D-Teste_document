import { randomInt, randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { NotFoundException } from '@nestjs/common';
import type { Cnae, Governance, HistoryGovernanceCnae, User } from 'database';
import type { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { StorageService, type SuccessResponse } from 'storage';
import { ESortTypes } from '../../enums/SortTypes.enum';
import { FakeGovernancesRepository } from '../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import { FakeHistoryCnaeRepository } from '../../repositories/HistoryCnaesRepository/fakes/historyCnaes.respository.fake';
import { HistoryCnaesService } from './historyCnaes.service';

const file = '' as unknown as Express.Multer.File;
const containerName = 'governance-';

describe('HistoryCnae', () => {
  let fakeHistoryCnaesRepository: FakeHistoryCnaeRepository;
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let storageService: StorageService;
  let fakeDocumentsRepository: FakeDocumentsRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let historyCnaeService: HistoryCnaesService;
  let fakeCompaniesRepository: FakeCompaniesRepository;

  let governanceData: Governance;
  let userData: User;
  let historyCnaeData: HistoryGovernanceCnae & { cnae: Cnae };
  let fileData: SuccessResponse;

  beforeEach(async () => {
    fakeHistoryCnaesRepository = new FakeHistoryCnaeRepository();
    fakeGovernancesRepository = new FakeGovernancesRepository();
    storageService = new StorageService();
    fakeDocumentsRepository = new FakeDocumentsRepository();
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);

    historyCnaeService = new HistoryCnaesService(
      fakeHistoryCnaesRepository,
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

    historyCnaeData = await fakeHistoryCnaesRepository.create({
      code: randomUUID(),
      createdAt: new Date(),
      createdBy: userData.id,
      governanceId: governanceData.id,
      operatedAt: new Date(),
      title: randomUUID()
    });
  });

  describe('listByGovernanceId', () => {
    describe('success case', () => {
      it('should be able to list by governance id', async () => {
        const historyCnaes = await historyCnaeService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyCnaes).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              cnae: expect.objectContaining({
                code: historyCnaeData.cnae.code,
                title: historyCnaeData.cnae.title
              })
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
          await historyCnaeService.listByGovernanceId({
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
      it('should be possible to upload a document for a history Cnae', async () => {
        const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
        uploadFileMock.mockResolvedValue(fileData);

        const createDocumentSpy = jest.spyOn(fakeDocumentsRepository, 'create');

        const historyCnaeDocument = await historyCnaeService.uploadDocument({
          cnpj: governanceData.cnpj,
          file: file,
          idNav: historyCnaeData.idNav
        });

        const document = await fakeDocumentsRepository.findById(historyCnaeDocument.id);

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + governanceData.cnpj);

        expect(createDocumentSpy).toHaveBeenCalledTimes(1);
        expect(createDocumentSpy).toHaveBeenCalledWith({
          url: fileData.fileName
        });

        expect(document).toStrictEqual(
          expect.objectContaining({
            idNav: historyCnaeDocument.id,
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
          await historyCnaeService.uploadDocument({
            cnpj: governanceData.cnpj,
            file: file,
            idNav: INVALID_HISTORY_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History cnae with id = ${INVALID_HISTORY_ID} not found`
          );
        }
      });
    });
  });

  describe('create', () => {
    const request = {
      operatedAt: new Date(),
      code: 'new cnae',
      title: 'new title',
      governanceId: randomInt(20),
      createdBy: randomInt(20)
    };

    describe('success case', () => {
      it('should be possible to create a new history', async () => {
        const historyCnae = await historyCnaeService.create(request);

        expect(historyCnae).toStrictEqual(
          expect.objectContaining({
            cnae: expect.objectContaining({
              code: 'new cnae',
              title: 'new title'
            })
          })
        );
      });
    });
  });

  describe('update', () => {
    describe('success case', () => {
      it('should be possible to update a history Cnae', async () => {
        await historyCnaeService.update({
          id: historyCnaeData.idNav,
          operated_at: new Date(),
          code: 'cnae updated',
          title: historyCnaeData.cnae.title,
          userId: userData.idNav
        });

        const historyCnaes = await fakeHistoryCnaesRepository.listByGovernanceId({
          governanceId: governanceData.id,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyCnaes).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              cnae: expect.objectContaining({
                code: 'cnae updated',
                title: historyCnaeData.cnae.title
              })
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
          await historyCnaeService.update({
            id: INVALID_HISTORY_ID,
            operated_at: new Date(),
            code: 'cnae updated',
            title: historyCnaeData.cnae.title,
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
        const INVALID_USER_ID = randomUUID();

        try {
          await historyCnaeService.update({
            id: historyCnaeData.idNav,
            operated_at: new Date(),
            code: 'cnae updated',
            title: historyCnaeData.cnae.title,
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
