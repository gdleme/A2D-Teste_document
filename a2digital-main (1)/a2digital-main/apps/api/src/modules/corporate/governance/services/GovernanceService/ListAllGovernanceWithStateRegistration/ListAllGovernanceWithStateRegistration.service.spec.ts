import { NotFoundException } from '@nestjs/common';
import { StateRegistrationStatus } from 'database';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import { CompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/implementations/Companies.repository';

import { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { GovernancesRepository } from '../../../repositories/GovernancesRepository/implementations/governance.repository';
import type { IListAllGovernanceWithStateRegistrationService } from './IListAllGovernanceWithStateRegistration.service';
import { ListAllGovernanceWithStateRegistrationService } from './ListAllGovernanceWithStateRegistration.service';

describe('ListAllGovernanceWithStateRegistrationService', () => {
  let companiesRepository: ICompaniesRepository;

  let governancesRepository: IGovernancesRepository;

  let listAllGovernanceWithStateRegistrationService: IListAllGovernanceWithStateRegistrationService;

  beforeEach(() => {
    companiesRepository = new CompaniesRepository(undefined);

    governancesRepository = new GovernancesRepository(undefined);

    listAllGovernanceWithStateRegistrationService =
      new ListAllGovernanceWithStateRegistrationService(companiesRepository, governancesRepository);
  });

  it('should throw NotFoundException if company does not exist', async () => {
    const data = {
      companyId: 'invalid-company-id',
      search: 'example-search-term',
      sortBy: 'createdAt',
      sortOrder: ESortTypes.DESC,
      status: StateRegistrationStatus.ACTIVE
    };

    companiesRepository.findByIdNav = jest.fn().mockResolvedValue(null);

    await expect(listAllGovernanceWithStateRegistrationService.execute(data)).rejects.toThrow(
      new NotFoundException(`Company with id = ${data.companyId} not found`)
    );

    expect(companiesRepository.findByIdNav).toHaveBeenCalledWith('invalid-company-id');
  });

  it('should call historyStateRegistrationsRepository.findAll with correct parameters', async () => {
    const companyId = 'valid-company-id';
    const search = 'search term';
    const sortBy = 'createdAt';
    const sortOrder = ESortTypes.ASC;
    const status = StateRegistrationStatus.ACTIVE;

    const mockCompany = { id: companyId };
    companiesRepository.findByIdNav = jest.fn().mockResolvedValue(mockCompany);

    governancesRepository.listAllWithHistoryStateRegistration = jest.fn().mockResolvedValue([]);

    await listAllGovernanceWithStateRegistrationService.execute({
      companyId,
      search,
      sortBy,
      sortOrder,
      status
    });

    expect(companiesRepository.findByIdNav).toHaveBeenCalledWith(companyId);

    expect(governancesRepository.listAllWithHistoryStateRegistration).toHaveBeenCalledWith({
      companyId,
      search,
      sortBy,
      sortOrder,
      status
    });
  });

  it('should return the correct result from the repository', async () => {
    const mockResult = [{ id: 'valid-governance-id', legalName: 'Legal Name' }];
    companiesRepository.findByIdNav = jest.fn().mockResolvedValue({ id: 'valid-company-id' });

    governancesRepository.listAllWithHistoryStateRegistration = jest
      .fn()
      .mockResolvedValue(mockResult);

    const result = await listAllGovernanceWithStateRegistrationService.execute({
      sortBy: 'createdAt',
      search: 'search term',
      companyId: 'company-id',
      sortOrder: ESortTypes.DESC,
      status: StateRegistrationStatus.ACTIVE
    });

    expect(result).toEqual(mockResult);
  });
});
