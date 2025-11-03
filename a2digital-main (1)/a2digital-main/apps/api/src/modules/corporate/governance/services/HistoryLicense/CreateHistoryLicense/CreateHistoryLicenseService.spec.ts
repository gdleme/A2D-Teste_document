import { NotFoundException } from '@nestjs/common';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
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
import { CreateHistoryLicenseService } from './CreateHistoryLicense.service';
import type { ICreateHistoryLicenseService } from './ICreateHistoryLicense.service';

describe('CreateHistoryLicenseService', () => {
  let fakeHistoryLicensesRepository: IHistoryLicensesRepository;
  let fakeGovernanceRepository: IGovernancesRepository;
  let fakeDocumentRepository: IDocumentsRepository;
  let fakeUsersRepository: IUsersRepository;
  let fakeLicensesRepository: ILicensesRepository;
  let mockStorageService: StorageService;

  let createHistoryLicenseService: ICreateHistoryLicenseService;

  beforeEach(() => {
    fakeHistoryLicensesRepository = new FakeHistoryLicenseRepository();
    fakeGovernanceRepository = new FakeGovernancesRepository();
    fakeDocumentRepository = new FakeDocumentsRepository();
    fakeUsersRepository = new FakeUsersRepository(new FakeCompaniesRepository(undefined));
    fakeLicensesRepository = new FakeLicensesRepository();
    mockStorageService = {
      uploadFile: jest.fn() as StorageService['uploadFile']
    } as StorageService;

    createHistoryLicenseService = new CreateHistoryLicenseService(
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

  it('should throw NotFoundException if user does not exist', async () => {
    const data = {
      userId: 'invalid-user-id',
      governanceId: 'valid-governance-id',
      licenseId: 'valid-license-id',
      documents: [],
      status: 'success',
      expiredAt: new Date(),
      operatedAt: new Date()
    };

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue(null);

    await expect(createHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`User with id = ${data.userId} not found`)
    );

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith('invalid-user-id');
  });

  it('should throw NotFoundException if governance does not exist', async () => {
    const data = {
      userId: 'valid-user-id',
      governanceId: 'invalid-governance-id',
      licenseId: 'valid-license-id',
      documents: [],
      status: 'success',
      expiredAt: new Date(),
      operatedAt: new Date()
    };

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });
    fakeGovernanceRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(createHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`Governance with id = ${data.governanceId} not found`)
    );

    expect(fakeGovernanceRepository.findById).toHaveBeenCalledWith('invalid-governance-id');
  });

  it('should throw NotFoundException if license does not exist', async () => {
    const data = {
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id',
      licenseId: 'invalid-license-id',
      documents: [],
      status: 'success',
      expiredAt: new Date(),
      operatedAt: new Date()
    };

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });
    fakeGovernanceRepository.findById = jest.fn().mockResolvedValue({ id: 'valid-governance-id' });
    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(createHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`License with id = ${data.licenseId} not found`)
    );

    expect(fakeLicensesRepository.findById).toHaveBeenCalledWith('invalid-license-id');
  });

  it('should upload each document and store the URLs in the repository', async () => {
    const mockFiles = ['file1', 'file2'] as unknown as Express.Multer.File[];
    fakeDocumentRepository.create = jest
      .fn()
      .mockResolvedValueOnce({ id: 'document-id-1' })
      .mockResolvedValueOnce({ id: 'document-id-2' });
    mockStorageService.uploadFile = jest
      .fn()
      .mockResolvedValueOnce({ fileName: 'file-url-1' })
      .mockResolvedValueOnce({ fileName: 'file-url-2' });
    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });
    fakeLicensesRepository.findById = jest.fn().mockResolvedValue({ id: 'valid-license-id' });
    fakeGovernanceRepository.findById = jest
      .fn()
      .mockResolvedValue({ id: 'valid-governance-id', cnpj: '123456789' });
    fakeHistoryLicensesRepository.create = jest.fn();

    await createHistoryLicenseService.execute({
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id',
      licenseId: 'valid-license-id',
      documents: mockFiles,
      status: 'success',
      expiredAt: new Date(),
      operatedAt: new Date()
    });

    expect(mockStorageService.uploadFile).toHaveBeenCalledTimes(mockFiles.length);
    expect(mockStorageService.uploadFile).toHaveBeenNthCalledWith(
      1,
      'file1',
      'governance-123456789'
    );
    expect(mockStorageService.uploadFile).toHaveBeenNthCalledWith(
      2,
      'file2',
      'governance-123456789'
    );

    expect(fakeDocumentRepository.create).toHaveBeenCalledTimes(mockFiles.length);
    expect(fakeDocumentRepository.create).toHaveBeenNthCalledWith(1, { url: 'file-url-1' });
    expect(fakeDocumentRepository.create).toHaveBeenNthCalledWith(2, { url: 'file-url-2' });

    expect(fakeHistoryLicensesRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({
        documentIds: ['document-id-1', 'document-id-2']
      })
    );
  });

  it('should throw an error if a document upload fails', async () => {
    const mockFiles = ['file1', 'file2'] as unknown as Express.Multer.File[];
    mockStorageService.uploadFile = jest
      .fn()
      .mockResolvedValueOnce({ fileName: 'file-url-1' })
      .mockRejectedValueOnce(new Error('Upload failed'));
    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });
    fakeLicensesRepository.findById = jest.fn().mockResolvedValue({ id: 'valid-license-id' });
    fakeGovernanceRepository.findById = jest
      .fn()
      .mockResolvedValue({ id: 'valid-governance-id', cnpj: '123456789' });
    fakeDocumentRepository.create = jest.fn();

    await expect(
      createHistoryLicenseService.execute({
        userId: 'valid-user-id',
        governanceId: 'valid-governance-id',
        licenseId: 'valid-license-id',
        documents: mockFiles,
        expiredAt: new Date(),
        status: 'success',
        operatedAt: new Date()
      })
    ).rejects.toThrow('Upload failed');

    expect(mockStorageService.uploadFile).toHaveBeenCalledTimes(2);
    expect(fakeDocumentRepository.create).toHaveBeenCalledTimes(1);
  });

  it('should upload documents and create a history license record', async () => {
    fakeDocumentRepository.create = jest.fn().mockResolvedValue({ id: 'document-id' });
    mockStorageService.uploadFile = jest.fn().mockResolvedValue({ fileName: 'file-url' });
    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });
    fakeLicensesRepository.findById = jest.fn().mockResolvedValue({ id: 'valid-license-id' });
    fakeGovernanceRepository.findById = jest
      .fn()
      .mockResolvedValue({ id: 'valid-governance-id', cnpj: '123456789' });
    fakeHistoryLicensesRepository.create = jest.fn();

    await createHistoryLicenseService.execute({
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id',
      licenseId: 'valid-license-id',
      documents: ['mock-file' as unknown as Express.Multer.File],
      expiredAt: new Date(),
      status: 'success',
      operatedAt: new Date()
    });

    expect(mockStorageService.uploadFile).toHaveBeenCalledWith('mock-file', 'governance-123456789');
    expect(fakeDocumentRepository.create).toHaveBeenCalledWith({ url: 'file-url' });
    expect(fakeHistoryLicensesRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({
        createdBy: 'valid-user-id',
        licenseId: 'valid-license-id',
        governanceId: 'valid-governance-id',
        documentIds: ['document-id']
      })
    );
  });
});
