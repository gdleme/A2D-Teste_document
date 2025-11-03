import { NotFoundException } from '@nestjs/common';
import type { ICitiesRepository } from '../../../../../addresses/repositories/CitiesRepository/ICities.repository';
import { FakeCitiesRepository } from '../../../../../addresses/repositories/CitiesRepository/fakes/FakeCities.repository';
import { FakeGovernancesRepository } from '../../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { FakeHistoryAddressRepository } from '../../../repositories/HistoryAddressRepository/fakes/historyAddress.respository.fake';
import type { IHistoryAddressesRepository } from '../../../repositories/HistoryAddressRepository/historyAddress.repository.interface';
import { FakeHistoryNireAndCompanyTypeRepository } from '../../../repositories/HistoryNireAndCompanyTypeRepository/fakes/historyNireAndCompanyType.respository.fake';
import type { IHistoryNireAndCompanyTypesRepository } from '../../../repositories/HistoryNireAndCompanyTypeRepository/historyNireAndCompanyType.repository.interface';
import type { IUpdateHistoryGovernanceBranchService } from './IUpdateHistoryGovernanceBranch.service';
import { UpdateHistoryGovernanceBranchService } from './UpdateHistoryGovernanceBranch.service';

describe('UpdateHistoryGovernanceBranchService', () => {
  let fakeCitiesRepository: ICitiesRepository;
  let fakeGovernancesRepository: IGovernancesRepository;
  let fakeHistoryAddressesRepository: IHistoryAddressesRepository;
  let fakeHistoryNireAndCompanyTypesRepository: IHistoryNireAndCompanyTypesRepository;

  let updateHistoryGovernanceBranchService: IUpdateHistoryGovernanceBranchService;

  beforeEach(() => {
    fakeCitiesRepository = new FakeCitiesRepository(undefined);
    fakeGovernancesRepository = new FakeGovernancesRepository();
    fakeHistoryAddressesRepository = new FakeHistoryAddressRepository();
    fakeHistoryNireAndCompanyTypesRepository = new FakeHistoryNireAndCompanyTypeRepository();

    updateHistoryGovernanceBranchService = new UpdateHistoryGovernanceBranchService(
      fakeCitiesRepository,
      fakeGovernancesRepository,
      fakeHistoryAddressesRepository,
      fakeHistoryNireAndCompanyTypesRepository
    );
  });

  it('should throw NotFoundException if governance is not found', async () => {
    fakeGovernancesRepository.findByIdWithHistory = jest.fn().mockResolvedValue(null);
    const params = {
      governanceId: 'invalid-governance-id',
      nire: 'nire',
      zipCode: '12345',
      address: 'address',
      complement: 'complement',
      operatedAt: new Date(),
      cityId: 'valid-city-id',
      editedBy: Number('valid-user-id')
    };

    await expect(updateHistoryGovernanceBranchService.execute(params)).rejects.toThrow(
      new NotFoundException('Governance with id = invalid-governance-id not found.')
    );
  });

  it('should throw NotFoundException if city is not found', async () => {
    fakeGovernancesRepository.findByIdWithHistory = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      nire: 'existing-nire',
      historyNires: []
    });
    fakeCitiesRepository.findByIdNav = jest.fn().mockResolvedValue(null);

    const params = {
      governanceId: 'valid-governance-id',
      cityId: 'invalid-city-id',
      address: 'address',
      complement: 'complement',
      editedBy: Number('valid-user-id'),
      nire: 'new-nire',
      operatedAt: new Date(),
      zipCode: '12345'
    };

    await expect(updateHistoryGovernanceBranchService.execute(params)).rejects.toThrow(
      new NotFoundException('City with id = invalid-city-id not found.')
    );
  });

  it('should update NIRE if it is different from the governance NIRE', async () => {
    const existingNire = { id: 'valid-nire-id', nire: 'old-nire', version: 1 };
    fakeGovernancesRepository.findByIdWithHistory = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      nire: 'old-nire',
      zipcode: '12345',
      cityId: 'valid-city-id',
      address: 'address',
      complement: 'complement',
      historyNires: [existingNire]
    });
    fakeCitiesRepository.findByIdNav = jest.fn().mockResolvedValue({ id: 'valid-city-id' });
    fakeHistoryNireAndCompanyTypesRepository.updateNire = jest.fn();
    fakeGovernancesRepository.updateBranch = jest.fn();
    const params = {
      governanceId: 'valid-governance-id',
      cityId: 'valid-city-id',
      address: 'address',
      complement: 'complement',
      editedBy: 1,
      nire: 'new-nire',
      operatedAt: new Date(),
      zipCode: '12345'
    };

    await updateHistoryGovernanceBranchService.execute(params);

    expect(fakeHistoryNireAndCompanyTypesRepository.updateNire).toHaveBeenCalledWith({
      nire: 'new-nire',
      editedBy: 1,
      operatedAt: params.operatedAt,
      id: 'valid-nire-id',
      version: 2
    });
    expect(fakeGovernancesRepository.updateBranch).toHaveBeenCalledWith({
      updatedBy: 1,
      nire: params.nire,
      address: params.address,
      cityId: 'valid-city-id',
      zipcode: params.zipCode,
      id: 'valid-governance-id',
      complement: params.complement
    });
  });

  it('should update address if it differs from the governance address', async () => {
    const existingAddress = { id: 'address-id', address: 'old-address', version: 1 };
    fakeGovernancesRepository.findByIdWithHistory = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      cityId: 'old-city-id',
      zipcode: '54321',
      nire: 'nire',
      address: 'old-address',
      complement: 'old-complement',
      historyAddresses: [existingAddress]
    });
    fakeCitiesRepository.findByIdNav = jest.fn().mockResolvedValue({ id: 'valid-city-id' });
    fakeHistoryAddressesRepository.update = jest.fn();
    fakeGovernancesRepository.updateBranch = jest.fn();

    const params = {
      governanceId: 'valid-governance-id',
      cityId: 'valid-city-id',
      address: 'new-address',
      complement: 'new-complement',
      editedBy: 1,
      nire: 'nire',
      operatedAt: new Date(),
      zipCode: '12345'
    };

    await updateHistoryGovernanceBranchService.execute(params);

    expect(fakeHistoryAddressesRepository.update).toHaveBeenCalledWith({
      address: 'new-address',
      zipCode: '12345',
      editedBy: 1,
      operatedAt: params.operatedAt,
      complement: 'new-complement',
      cityId: 'valid-city-id',
      id: 'address-id',
      version: 2
    });

    expect(fakeGovernancesRepository.updateBranch).toHaveBeenCalledWith({
      updatedBy: 1,
      nire: params.nire,
      address: params.address,
      cityId: 'valid-city-id',
      zipcode: params.zipCode,
      id: 'valid-governance-id',
      complement: params.complement
    });
  });
});
