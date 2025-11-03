import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import type { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import type { GovernanceService } from '../governance.service';
import { BulkCreateGovernanceService } from './BulkCreateGovernance.service';
import type { IBulkCreateGovernanceService } from './IBulkCreateGovernance.service';

const mockXlsxService: Partial<XlsxService> = {
  readFile: jest.fn()
};

const mockGovernanceService: Partial<GovernanceService> = {
  create: jest.fn()
};

describe('BulkCreateGovernanceService', () => {
  let fakeUsersRepository: IUsersRepository;

  let bulkCreateGovernanceService: IBulkCreateGovernanceService;

  beforeEach(() => {
    fakeUsersRepository = new FakeUsersRepository(undefined);

    bulkCreateGovernanceService = new BulkCreateGovernanceService(
      fakeUsersRepository,
      mockGovernanceService as GovernanceService,
      mockXlsxService as XlsxService
    );
  });

  it('should throw error if file is not provided', async () => {
    await expect(
      bulkCreateGovernanceService.execute({ userId: 'valid-user-id', file: null })
    ).rejects.toThrow(new BadRequestException('Missing file'));
  });

  it('should throw NotFoundException if user does not exist', async () => {
    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue(null);

    await expect(
      bulkCreateGovernanceService.execute({
        userId: 'invalid-user-id',
        file: 'dummy-file' as unknown as Express.Multer.File
      })
    ).rejects.toThrow(new NotFoundException('User with id = invalid-user-id not found'));

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith('invalid-user-id');
  });

  it('should process the file correctly and create governances', async () => {
    fakeUsersRepository.findUserById = jest
      .fn()
      .mockResolvedValue({ id: 'valid-user-id', name: 'Test User' });
    mockXlsxService.readFile = jest
      .fn()
      .mockResolvedValue([{ 'ID Net Office': 'Test Company', CNPJ: '123456789' }]);

    const result = await bulkCreateGovernanceService.execute({
      userId: 'valid-user-id',
      file: 'dummy-file' as unknown as Express.Multer.File
    });

    expect(result.success).toBe(1);
    expect(result.errors).toHaveLength(0);
    expect(mockGovernanceService.create).toHaveBeenCalledWith({
      cnpj: '123456789',
      notificationRecipients: [],
      netOfficeClientId: 'Test Company',
      user: { id: 'valid-user-id', name: 'Test User' }
    });
  });

  it('should log errors when processing invalid rows', async () => {
    fakeUsersRepository.findUserById = jest
      .fn()
      .mockResolvedValue({ id: 'valid-user-id', name: 'Test User' });
    mockXlsxService.readFile = jest
      .fn()
      .mockResolvedValue([{ 'ID Net Office': undefined, CNPJ: '987654321' }]);

    const result = await bulkCreateGovernanceService.execute({
      userId: 'valid-user-id',
      file: 'dummy-file' as unknown as Express.Multer.File
    });

    expect(result.success).toBe(0);
    expect(result.errors).toHaveLength(1);
  });
});
