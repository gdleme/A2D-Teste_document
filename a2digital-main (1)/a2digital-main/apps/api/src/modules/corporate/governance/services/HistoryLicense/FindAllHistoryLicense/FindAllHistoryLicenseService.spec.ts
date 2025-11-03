import { NotFoundException } from '@nestjs/common';
import { FakeGovernancesRepository } from '../../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { FakeHistoryLicenseRepository } from '../../../repositories/HistoryLicenseRepository/fakes/historyLicense.respository.fake';
import type { IHistoryLicensesRepository } from '../../../repositories/HistoryLicenseRepository/historyLicense.repository.interface';
import { FindAllHistoryLicenseService } from './FindAllHistoryLicense.service';
import type { IFindAllHistoryLicenseService } from './IFindAllHistoryLicense.service';

describe('FindAllHistoryLicenseService', () => {
  let fakeHistoryLicensesRepository: IHistoryLicensesRepository;
  let fakeGovernanceRepository: IGovernancesRepository;

  let findAllHistoryLicenseService: IFindAllHistoryLicenseService;

  beforeEach(() => {
    fakeHistoryLicensesRepository = new FakeHistoryLicenseRepository();
    fakeGovernanceRepository = new FakeGovernancesRepository();

    findAllHistoryLicenseService = new FindAllHistoryLicenseService(
      fakeHistoryLicensesRepository,
      fakeGovernanceRepository
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should throw NotFoundException if governance does not exist', async () => {
    const data = {
      governanceId: 'invalid-governance-id',
      createdAt: null,
      operatedAt: null,
      search: ''
    };

    fakeGovernanceRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(findAllHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`Governance with id = ${data.governanceId} not found`)
    );

    expect(fakeGovernanceRepository.findById).toHaveBeenCalledWith('invalid-governance-id');
  });

  it('should return history licenses when governance is found', async () => {
    const governanceId = 'valid-governance-id';
    const governance = { id: governanceId, name: 'Governance 123' };
    const licenses = [
      { id: '1', license: 'License 1' },
      { id: '2', license: 'License 2' }
    ];

    fakeGovernanceRepository.findById = jest.fn().mockResolvedValue(governance);
    fakeHistoryLicensesRepository.listByGovernanceId = jest.fn().mockResolvedValue(licenses);

    const result = await findAllHistoryLicenseService.execute({
      governanceId,
      createdAt: null,
      operatedAt: null,
      search: ''
    });

    expect(result).toEqual(licenses);
    expect(fakeGovernanceRepository.findById).toHaveBeenCalledWith(governanceId);
    expect(fakeHistoryLicensesRepository.listByGovernanceId).toHaveBeenCalledWith({
      governanceId,
      createdAt: null,
      operatedAt: null,
      search: ''
    });
  });
});
