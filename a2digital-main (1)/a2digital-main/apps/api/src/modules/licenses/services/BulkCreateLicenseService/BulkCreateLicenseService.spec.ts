import type { IInstitutionsRepository } from 'src/modules/institutions/repositories/IInstitutions.repository';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import type { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import type { ILicensesRepository } from '../../repositories/LicensesRepository/ILicensesRepository';
import { FakeLicensesRepository } from '../../repositories/LicensesRepository/fake/FakeLicensesRepository';
import { BulkCreateLicenseService } from './BulkCreateLicense.service';
import type { IBulkCreateLicenseService } from './IBulkCreateLicense.service';

const mockXlsxService: Partial<XlsxService> = {
  readFile: jest.fn()
};

describe('BulkCreateLicenseService', () => {
  let fakeLicensesRepository: ILicensesRepository;
  let fakeInstitutionsRepository: IInstitutionsRepository;

  let bulkCreateLicenseService: IBulkCreateLicenseService;

  beforeEach(() => {
    fakeLicensesRepository = new FakeLicensesRepository();
    fakeInstitutionsRepository = new FakeInstitutionsRepository();

    bulkCreateLicenseService = new BulkCreateLicenseService(
      fakeLicensesRepository,
      fakeInstitutionsRepository,
      mockXlsxService as XlsxService
    );

    jest.clearAllMocks();
  });

  it('should process and create licenses successfully', async () => {
    const mockData = [
      { Nome: 'License1', Instituição: 'Institution1', Dias: 30 },
      { Nome: 'License2', Instituição: 'Institution2', Dias: 60 }
    ];

    const mockInstitution1 = { id: 'inst1', title: 'Institution1' };
    const mockInstitution2 = { id: 'inst2', title: 'Institution2' };

    fakeLicensesRepository.create = jest.fn();
    mockXlsxService.readFile = jest.fn().mockResolvedValue(mockData);
    fakeLicensesRepository.findByTitle = jest.fn().mockResolvedValue(null);
    fakeInstitutionsRepository.findByTitle = jest
      .fn()
      .mockResolvedValueOnce(mockInstitution1)
      .mockResolvedValueOnce(mockInstitution2);

    const result = await bulkCreateLicenseService.execute(
      'mockFilePath' as unknown as Express.Multer.File
    );

    expect(result.success).toBe(2);
    expect(result.errors).toHaveLength(0);
    expect(mockXlsxService.readFile).toHaveBeenCalledWith('mockFilePath');
    expect(fakeInstitutionsRepository.findByTitle).toHaveBeenCalledTimes(2);
    expect(fakeLicensesRepository.create).toHaveBeenCalledTimes(2);
  });

  it('should handle errors and add to response errors list', async () => {
    const mockData = [{ Nome: 'License1', Instituição: 'Institution1', Dias: 30 }];

    fakeLicensesRepository.create = jest.fn();
    mockXlsxService.readFile = jest.fn().mockResolvedValue(mockData);
    fakeInstitutionsRepository.findByTitle = jest.fn().mockResolvedValueOnce(null);

    const result = await bulkCreateLicenseService.execute(
      'mockFilePath' as unknown as Express.Multer.File
    );

    expect(result.success).toBe(0);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain('Institution with title = Institution1 not found');
    expect(fakeLicensesRepository.create).not.toHaveBeenCalled();
  });

  it('should update License if it exists', async () => {
    const mockData = [{ Nome: 'License1', Instituição: 'Institution1', Dias: 45 }];

    const mockLicense = {
      idNav: 'license1',
      title: 'License1',
      institution: { title: 'OldInstitution' },
      institutionId: 'oldInstId',
      daysBeforeNotification: [30]
    };

    const mockInstitution = { id: 'newInstId', title: 'Institution1' };

    fakeLicensesRepository.update = jest.fn();
    mockXlsxService.readFile = jest.fn().mockResolvedValue(mockData);
    fakeLicensesRepository.findByTitle = jest.fn().mockResolvedValue(mockLicense);
    fakeInstitutionsRepository.findByTitle = jest.fn().mockResolvedValue(mockInstitution);

    const result = await bulkCreateLicenseService.execute(
      'mockFilePath' as unknown as Express.Multer.File
    );

    expect(result.success).toBe(1);
    expect(result.errors).toHaveLength(0);
    expect(fakeLicensesRepository.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'license1',
        institutionId: 'newInstId',
        daysBeforeNotification: [45]
      })
    );
  });
});
