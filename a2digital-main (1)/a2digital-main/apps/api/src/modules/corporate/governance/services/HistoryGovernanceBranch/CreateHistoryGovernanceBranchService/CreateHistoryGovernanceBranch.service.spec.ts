import { ConflictException, NotFoundException } from '@nestjs/common';
import type { ICitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/ICities.repository';
import { FakeCitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/fakes/FakeCities.repository';
import type { ICountriesRepository } from 'src/modules/addresses/repositories/CountriesRepository/ICountries.repository';
import { CountriesRepository } from 'src/modules/addresses/repositories/CountriesRepository/implementations/Countries.repository';
import type { IStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/IStates.repository';
import { StatesRepository } from 'src/modules/addresses/repositories/StatesRepository/implementations/States.repository';
import type { SerProService } from 'src/modules/serPro/serpro.service';

import { FakeCnaeRepository, type ICNAERepository } from '../../../repositories/CNAERepository';
import {
  FakeCnpjStatusRepository,
  type ICNPJStatusRepository
} from '../../../repositories/CNPJStatusRepository';
import {
  FakeCompanyTypeRepository,
  type ICompanyTypeRepository
} from '../../../repositories/CompanyTypeRepository';
import { FakeGovernancesRepository } from '../../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { CreateHistoryGovernanceBranchService } from './CreateHistoryGovernanceBranch.service';
import type { ICreateHistoryGovernanceBranchService } from './ICreateHistoryGovernanceBranch.service';

describe('CreateHistoryGovernanceBranchService', () => {
  let fakeGovernancesRepository: IGovernancesRepository;
  let fakeCitiesRepository: ICitiesRepository;
  let statesRepository: IStatesRepository;
  let countriesRepository: ICountriesRepository;
  let fakeCNPJStatusRepository: ICNPJStatusRepository;
  let fakeCNAERepository: ICNAERepository;
  let fakeCompanyTypRepository: ICompanyTypeRepository;
  let mockSerProService: SerProService;

  let createHistoryGovernanceBranchService: ICreateHistoryGovernanceBranchService;

  beforeEach(() => {
    fakeGovernancesRepository = new FakeGovernancesRepository();

    fakeCitiesRepository = new FakeCitiesRepository(undefined);

    statesRepository = new StatesRepository(undefined);

    countriesRepository = new CountriesRepository(undefined);

    fakeCNPJStatusRepository = new FakeCnpjStatusRepository();

    fakeCNAERepository = new FakeCnaeRepository();

    fakeCompanyTypRepository = new FakeCompanyTypeRepository();

    mockSerProService = {
      execute: jest.fn()
    } as unknown as SerProService;

    createHistoryGovernanceBranchService = new CreateHistoryGovernanceBranchService(
      fakeGovernancesRepository,
      fakeCitiesRepository,
      statesRepository,
      countriesRepository,
      fakeCNPJStatusRepository,
      fakeCNAERepository,
      fakeCompanyTypRepository,
      mockSerProService
    );
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should throw NotFoundException if the company is not found in SerPro', async () => {
    mockSerProService.execute = jest.fn().mockResolvedValue(null);

    await expect(
      createHistoryGovernanceBranchService.execute({
        cnpj: '12345678000199',
        netOfficeClientId: 1,
        createdBy: 1,
        governanceId: 1
      })
    ).rejects.toThrow(
      new NotFoundException('Company in serPro with cnpj = 12345678000199 not found')
    );
  });

  it('should throw ConflictException if governance already exists', async () => {
    mockSerProService.execute = jest.fn().mockResolvedValue({ tradeName: 'Empresa Exemplo' });

    fakeGovernancesRepository.findByCNPJ = jest.fn().mockResolvedValue(true);

    await expect(
      createHistoryGovernanceBranchService.execute({
        cnpj: '12345678000199',
        netOfficeClientId: 1,
        createdBy: 1,
        governanceId: 1
      })
    ).rejects.toThrow(
      new ConflictException('Governance with cnpj = 12345678000199 already exists')
    );
  });

  it('should create successful governance', async () => {
    const company = {
      tradeName: 'Empresa Exemplo',
      registrationStatus: { code: 'A', date: '2023-01-01' },
      mainCnae: { code: '6201-5', description: 'Desenvolvimento de software' },
      legalNature: { code: '206-2' },
      incorporationDate: '2020-01-01',
      authorizedCapital: '100000',
      address: {
        state: 'SP',
        country: { description: 'Brasil' },
        city: { description: 'São Paulo' }
      },
      administrators: [],
      secondaryCnaes: []
    };

    mockSerProService.execute = jest.fn().mockResolvedValue(company);

    fakeGovernancesRepository.findByCNPJ = jest.fn().mockResolvedValue(null);

    fakeCitiesRepository.findOrCreateByNameAndState = jest.fn().mockResolvedValue({ id: '1' });

    countriesRepository.findOrCreateByName = jest.fn().mockResolvedValue({ id: '1' });

    statesRepository.findOrCreateByNameAndCountry = jest.fn().mockResolvedValue({ id: '1' });

    fakeCNPJStatusRepository.findByOrCreate = jest.fn().mockResolvedValue({ id: 1 });

    fakeCNAERepository.findByOrCreate = jest.fn().mockResolvedValue({ id: 1 });

    fakeCompanyTypRepository.findByOrCreate = jest.fn().mockResolvedValue({ id: 1 });

    fakeGovernancesRepository.create = jest.fn().mockResolvedValue({ id: 1 });

    await createHistoryGovernanceBranchService.execute({
      cnpj: '12345678000199',
      netOfficeClientId: 1,
      createdBy: 1,
      governanceId: 1
    });

    expect(countriesRepository.findOrCreateByName).toHaveBeenCalledWith('Brasil');

    expect(statesRepository.findOrCreateByNameAndCountry).toHaveBeenCalledWith('SP', '1');

    expect(fakeCitiesRepository.findOrCreateByNameAndState).toHaveBeenCalledWith('São Paulo', '1');

    expect(fakeGovernancesRepository.create).toHaveBeenCalledWith({
      company,
      administrators: [],
      cityId: '1',
      stateId: '1',
      countryId: '1',
      notificationRecipients: [],
      createdBy: 1,
      cnpjStatusId: 1,
      companyTypeId: 1,
      companyId: 1,
      governanceParentId: 1,
      cnaeIds: [1]
    });
  });
});
