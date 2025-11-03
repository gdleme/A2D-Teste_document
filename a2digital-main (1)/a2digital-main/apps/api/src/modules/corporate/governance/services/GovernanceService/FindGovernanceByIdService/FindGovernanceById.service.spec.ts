import { NotFoundException } from '@nestjs/common';

import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { GovernancesRepository } from '../../../repositories/GovernancesRepository/implementations/governance.repository';
import { FindGovernanceByIdService } from './FindGovernanceById.service';
import type { IFindGovernanceByIdService } from './IFindGovernanceById.service';

describe('FindGovernanceByIdService', () => {
  let governancesRepository: IGovernancesRepository;

  let findGovernanceByIdService: IFindGovernanceByIdService;

  beforeEach(() => {
    governancesRepository = new GovernancesRepository(undefined);

    findGovernanceByIdService = new FindGovernanceByIdService(governancesRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should throw NotFoundException if governance does not exist', async () => {
    governancesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(
      findGovernanceByIdService.execute({ id: 'invalid-governance-id' })
    ).rejects.toThrow(
      new NotFoundException('Governance with id = invalid-governance-id not found')
    );

    expect(governancesRepository.findById).toHaveBeenCalledWith('invalid-governance-id', {
      companyType: false,
      owner: false,
      city: false
    });
  });

  it('should return governance with valid ID', async () => {
    governancesRepository.findById = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      legalName: 'valid-legal-name',
      cnpj: '52986283000196'
    });

    const governance = await findGovernanceByIdService.execute({ id: 'valid-governance-id' });

    expect(governancesRepository.findById).toHaveBeenCalledWith('valid-governance-id', {
      companyType: false,
      owner: false,
      city: false
    });

    expect(governance).toEqual({
      id: 'valid-governance-id',
      legalName: 'valid-legal-name',
      cnpj: '52986283000196'
    });
  });
});
