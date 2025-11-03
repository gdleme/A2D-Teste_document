import { randomInt, randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { NotFoundException } from '@nestjs/common';
import {
  type Governance,
  GovernanceAdministratorProfile,
  type HistoryGovernanceAdministrator,
  type User
} from 'database';
import type { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { StorageService, type SuccessResponse } from 'storage';
import { ESortTypes } from '../../enums/SortTypes.enum';
import { FakeGovernancesRepository } from '../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import { FakeHistoryManagementRepository } from '../../repositories/HistoryManagementRepository/fakes/historyLicense.respository.fake';
import { HistoryManagementService } from './historyManagement.service';

const file = '' as unknown as Express.Multer.File;
const containerName = 'governance-';

describe('HistoryManagement', () => {
  let fakeHistoryManagementsRepository: FakeHistoryManagementRepository;
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let storageService: StorageService;
  let fakeDocumentsRepository: FakeDocumentsRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let historyManagementService: HistoryManagementService;
  let fakeCompaniesRepository: FakeCompaniesRepository;

  let governanceData: Governance;
  let userData: User;
  let historyManagementData: HistoryGovernanceAdministrator;
  let fileData: SuccessResponse;

  beforeEach(async () => {
    fakeHistoryManagementsRepository = new FakeHistoryManagementRepository();
    fakeGovernancesRepository = new FakeGovernancesRepository();
    storageService = new StorageService();
    fakeDocumentsRepository = new FakeDocumentsRepository();
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);

    historyManagementService = new HistoryManagementService(
      fakeHistoryManagementsRepository,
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

    historyManagementData = await fakeHistoryManagementsRepository.create({
      name: randomUUID(),
      profile: GovernanceAdministratorProfile.SOCIO,
      createdBy: governanceData.createdBy,
      governanceId: governanceData.id,
      operatedAt: new Date()
    });
  });

  describe('listByGovernanceId', () => {
    describe('success case', () => {
      it('should be able to list by governance id', async () => {
        const historyManagements = await historyManagementService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyManagements).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              name: historyManagementData.name,
              profile: historyManagementData.profile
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
          await historyManagementService.listByGovernanceId({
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

        const historyManagementDocument = await historyManagementService.uploadDocument({
          cnpj: governanceData.cnpj,
          file: file,
          idNav: historyManagementData.idNav
        });

        const document = await fakeDocumentsRepository.findById(historyManagementDocument.id);

        expect(uploadFileMock).toHaveBeenCalledTimes(1);
        expect(uploadFileMock).toHaveBeenCalledWith(file, containerName + governanceData.cnpj);

        expect(createDocumentSpy).toHaveBeenCalledTimes(1);
        expect(createDocumentSpy).toHaveBeenCalledWith({
          url: fileData.fileName
        });

        expect(document).toStrictEqual(
          expect.objectContaining({
            idNav: historyManagementDocument.id,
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
          await historyManagementService.uploadDocument({
            cnpj: governanceData.cnpj,
            file: file,
            idNav: INVALID_HISTORY_ID
          });
        } catch (error) {
          expect(error).toBeInstanceOf(NotFoundException);
          expect(error).toHaveProperty(
            'message',
            `History management with id = ${INVALID_HISTORY_ID} not found`
          );
        }
      });
    });
  });

  describe('create', () => {
    const request = {
      operatedAt: new Date(),
      name: 'new name',
      profile: GovernanceAdministratorProfile.SOCIO_ADMINISTRADOR,
      governanceId: randomInt(20),
      createdBy: randomInt(20)
    };

    describe('success case', () => {
      it('should be possible to create a new history', async () => {
        const historyManagement = await historyManagementService.create(request);

        expect(historyManagement).toStrictEqual(
          expect.objectContaining({
            name: request.name,
            profile: request.profile
          })
        );
      });
    });
  });

  describe('update', () => {
    const request = {
      name: randomUUID(),
      profile: GovernanceAdministratorProfile.SOCIO
    };

    describe('success case', () => {
      it('should be possible to update a history address', async () => {
        await historyManagementService.update({
          ...request,
          id: historyManagementData.idNav,
          userId: userData.idNav
        });

        const historyManagements = await historyManagementService.listByGovernanceId({
          governanceId: governanceData.idNav,
          createdAt: ESortTypes.ASC,
          operatedAt: ESortTypes.ASC
        });

        expect(historyManagements).toStrictEqual(
          expect.arrayContaining([
            expect.objectContaining({
              name: request.name,
              profile: request.profile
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
          await historyManagementService.update({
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
