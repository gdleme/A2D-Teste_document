import { NotFoundException } from '@nestjs/common';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { FakeDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/fake/FakeDocumentsRepository';
import type { ILicensesRepository } from 'src/modules/licenses/repositories/LicensesRepository/ILicensesRepository';
import { FakeLicensesRepository } from 'src/modules/licenses/repositories/LicensesRepository/fake/FakeLicensesRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import type { StorageService } from 'storage';
import { FakeGovernancesRepository } from '../../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { FakeHistoryLicenseRepository } from '../../../repositories/HistoryLicenseRepository/fakes/historyLicense.respository.fake';
import type { IHistoryLicensesRepository } from '../../../repositories/HistoryLicenseRepository/historyLicense.repository.interface';
import type { IUpdateHistoryLicenseService } from './IUpdateHistoryLicense.service';
import { UpdateHistoryLicenseService } from './UpdateHistoryLicense.service';

describe('UpdateHistoryLicenseService', () => {
  let fakeHistoryLicensesRepository: IHistoryLicensesRepository;
  let fakeGovernanceRepository: IGovernancesRepository;
  let fakeDocumentRepository: IDocumentsRepository;
  let fakeUsersRepository: IUsersRepository;
  let fakeLicensesRepository: ILicensesRepository;
  let mockStorageService: StorageService;

  let updateHistoryLicenseService: IUpdateHistoryLicenseService;

  beforeEach(() => {
    fakeHistoryLicensesRepository = new FakeHistoryLicenseRepository();
    fakeGovernanceRepository = new FakeGovernancesRepository();
    fakeDocumentRepository = new FakeDocumentsRepository();
    fakeUsersRepository = new FakeUsersRepository(undefined);
    fakeLicensesRepository = new FakeLicensesRepository();
    mockStorageService = {
      uploadFile: jest.fn() as StorageService['uploadFile']
    } as StorageService;

    updateHistoryLicenseService = new UpdateHistoryLicenseService(
      fakeHistoryLicensesRepository,
      fakeGovernanceRepository,
      fakeDocumentRepository,
      fakeUsersRepository,
      fakeLicensesRepository,
      mockStorageService
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should throw NotFoundException if history license is not found', async () => {
    const data = {
      id: 'invalid-id',
      userId: 'valid-id',
      governanceId: 'valid-governance-id',
      licenseId: 'valid-license-id',
      documents: [],
      expiredAt: new Date(),
      operatedAt: new Date()
    };

    fakeHistoryLicensesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(updateHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`History License with id = ${data.id} not found`)
    );

    expect(fakeHistoryLicensesRepository.findById).toHaveBeenCalledWith('invalid-id');
  });

  it('should throw NotFoundException if user does not exist', async () => {
    const data = {
      id: 'valid-id',
      userId: 'invalid-user-id',
      governanceId: 'valid-governance-id',
      licenseId: 'valid-license-id',
      documents: [],
      expiredAt: new Date(),
      operatedAt: new Date()
    };

    fakeHistoryLicensesRepository.findById = jest.fn().mockResolvedValue({ id: 'valid-id' });
    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue(null);

    await expect(updateHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`User with id = ${data.userId} not found`)
    );

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith('invalid-user-id');
  });

  it('should throw NotFoundException if governance does not exist', async () => {
    const data = {
      id: 'valid-id',
      userId: 'valid-user-id',
      governanceId: 'invalid-governance-id',
      licenseId: 'valid-license-id',
      documents: [],
      expiredAt: new Date(),
      operatedAt: new Date()
    };

    fakeHistoryLicensesRepository.findById = jest.fn().mockResolvedValue({ id: 'valid-id' });
    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });
    fakeGovernanceRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(updateHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`Governance with id = ${data.governanceId} not found`)
    );

    expect(fakeGovernanceRepository.findById).toHaveBeenCalledWith('invalid-governance-id');
  });

  it('should throw NotFoundException if license does not exist', async () => {
    const data = {
      id: 'valid-id',
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id',
      licenseId: 'invalid-license-id',
      documents: [],
      expiredAt: new Date(),
      operatedAt: new Date()
    };

    fakeHistoryLicensesRepository.findById = jest.fn().mockResolvedValue({ id: 'valid-id' });
    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });
    fakeGovernanceRepository.findById = jest.fn().mockResolvedValue({ id: 'valid-governance-id' });
    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(updateHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`License with id = ${data.licenseId} not found`)
    );

    expect(fakeLicensesRepository.findById).toHaveBeenCalledWith('invalid-license-id');
  });

  it('should update history license when all dependencies are valid', async () => {
    const id = '1';
    const userId = 'user-1';
    const licenseId = 'license-1';
    const governanceId = 'gov-1';
    const documents = [{ fileName: 'file1.pdf' }] as unknown as Express.Multer.File[];
    const expiredAt = new Date('2024-12-30');
    const operatedAt = new Date('2024-12-30');

    const historyLicense = { id, version: 1 };
    const user = { id: userId };
    const license = { id: licenseId };
    const governance = { cnpj: 'cnpj-123' };

    fakeHistoryLicensesRepository.findById = jest.fn().mockResolvedValue(historyLicense);
    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue(user);
    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(license);
    fakeGovernanceRepository.findById = jest.fn().mockResolvedValue(governance);
    mockStorageService.uploadFile = jest.fn().mockResolvedValue({ fileName: 'file1.pdf' });
    fakeDocumentRepository.create = jest.fn().mockResolvedValue({ id: 'doc1' });
    fakeHistoryLicensesRepository.update = jest.fn();

    await updateHistoryLicenseService.execute({
      id,
      documents,
      expiredAt,
      licenseId,
      operatedAt,
      userId,
      governanceId
    });

    expect(fakeHistoryLicensesRepository.update).toHaveBeenCalledWith({
      editedBy: user.id,
      id: historyLicense.id,
      licenseId: license.id,
      documentIds: ['doc1'],
      expiredAt: new Date(expiredAt),
      operatedAt: new Date(operatedAt),
      version: historyLicense.version + 1
    });
    expect(mockStorageService.uploadFile).toHaveBeenCalledWith(1);
    expect(fakeDocumentRepository.create).toHaveBeenCalledWith({ url: 'file1.pdf' });
  });
});
