import { NotFoundException } from '@nestjs/common';

import { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { GovernancesRepository } from '../../../repositories/GovernancesRepository/implementations/governance.repository';
import {
  HistoryMunicipalRegistrationsRepository,
  type IHistoryMunicipalRegistrationsRepository
} from '../../../repositories/HistoryMunicipalRegistrationRepository';
import type { IListByGovernanceIdHistoryMunicipalRegistrationService } from './IListByGovernanceIdHistoryMunicipalRegistration.service';
import { ListByGovernanceIdHistoryMunicipalRegistrationService } from './ListByGovernanceIdHistoryMunicipalRegistration.service';

describe('ListByGovernanceIdHistoryMunicipalRegistrationService', () => {
  let governancesRepository: IGovernancesRepository;
  let historyMunicipalRegistrationsRepository: IHistoryMunicipalRegistrationsRepository;
  let service: IListByGovernanceIdHistoryMunicipalRegistrationService;

  beforeAll(() => {
    governancesRepository = new GovernancesRepository(undefined);

    historyMunicipalRegistrationsRepository = new HistoryMunicipalRegistrationsRepository(
      undefined
    );

    service = new ListByGovernanceIdHistoryMunicipalRegistrationService(
      governancesRepository,
      historyMunicipalRegistrationsRepository
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should throw NotFoundException if governance does not exist', async () => {
    governancesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(
      service.execute({ governanceId: 'invalid-governance-id', orderBy: ESortTypes.ASC })
    ).rejects.toThrow(
      new NotFoundException('Governance with id = invalid-governance-id not found')
    );

    expect(governancesRepository.findById).toHaveBeenCalledWith('invalid-governance-id');
  });

  it('should return historical municipal records when governance exists', async () => {
    const mockGovernance = { id: 'valid-governance-id' };
    const mockRecords = [
      { id: 'valid-history-municipal-registration-id-1' },
      { id: 'valid-history-municipal-registration-id-2' }
    ];

    governancesRepository.findById = jest.fn().mockResolvedValue(mockGovernance);

    historyMunicipalRegistrationsRepository.listByGovernanceId = jest
      .fn()
      .mockResolvedValue(mockRecords);

    const result = await service.execute({
      governanceId: 'valid-governance-id',
      orderBy: ESortTypes.ASC
    });

    expect(result).toEqual(mockRecords);

    expect(governancesRepository.findById).toHaveBeenCalledWith('valid-governance-id');

    expect(historyMunicipalRegistrationsRepository.listByGovernanceId).toHaveBeenCalledWith({
      governanceId: 'valid-governance-id',
      search: undefined,
      sortBy: undefined,
      orderBy: ESortTypes.ASC
    });
  });
});
