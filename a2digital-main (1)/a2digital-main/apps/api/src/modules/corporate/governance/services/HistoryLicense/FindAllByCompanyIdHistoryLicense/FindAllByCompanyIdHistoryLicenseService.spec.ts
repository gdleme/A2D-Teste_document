import { NotFoundException } from '@nestjs/common';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { FakeHistoryLicenseRepository } from '../../../repositories/HistoryLicenseRepository/fakes/historyLicense.respository.fake';
import type { IHistoryLicensesRepository } from '../../../repositories/HistoryLicenseRepository/historyLicense.repository.interface';
import { FindAllByCompanyIdHistoryLicenseService } from './FindAllByCompanyIdHistoryLicense.service';
import type { IFindAllByCompanyIdHistoryLicenseService } from './IFindAllByCompanyIdHistoryLicense.service';

describe('FindAllByCompanyIdHistoryLicenseService', () => {
  let fakeHistoryLicensesRepository: IHistoryLicensesRepository;
  let fakeUsersRepository: IUsersRepository;
  let fakeCompaniesRepository: ICompaniesRepository;

  let findAllByCompanyIdHistoryLicenseService: IFindAllByCompanyIdHistoryLicenseService;

  beforeEach(() => {
    fakeHistoryLicensesRepository = new FakeHistoryLicenseRepository();
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);

    findAllByCompanyIdHistoryLicenseService = new FindAllByCompanyIdHistoryLicenseService(
      fakeUsersRepository,
      fakeCompaniesRepository,
      fakeHistoryLicensesRepository
    );
  });

  it('should throw NotFoundException if user does not exist', async () => {
    const data = { userId: 'invalid-user-id', search: 'query' };

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue(null);

    await expect(findAllByCompanyIdHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`User with id = ${data.userId} not found`)
    );

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith('invalid-user-id');
  });

  it('should throw NotFoundException if company does not exist', async () => {
    const data = { userId: 'valid-user-id', search: 'query' };

    fakeUsersRepository.findUserById = jest
      .fn()
      .mockResolvedValue({ companyId: 'invalid-company-id' });
    fakeCompaniesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(findAllByCompanyIdHistoryLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException('Company with id = invalid-company-id not found')
    );

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith('valid-user-id');
    expect(fakeCompaniesRepository.findById).toHaveBeenCalledWith('invalid-company-id');
  });

  it('should return history licenses for the company', async () => {
    const company = { id: 'valid-company-id' };
    const user = { id: 'valid-user-id', companyId: 'valid-company-id' };
    const historyLicenses = [{ id: 'valid-history-license-1' }, { id: 'valid-history-license-2' }];

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue(user);
    fakeCompaniesRepository.findById = jest.fn().mockResolvedValue(company);
    fakeHistoryLicensesRepository.listByCompanyId = jest.fn().mockResolvedValue(historyLicenses);

    const result = await findAllByCompanyIdHistoryLicenseService.execute({
      userId: 'valid-user-id',
      search: 'test'
    });

    expect(result).toEqual(historyLicenses);
    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith('valid-user-id');
    expect(fakeCompaniesRepository.findById).toHaveBeenCalledWith('valid-company-id');
    expect(fakeHistoryLicensesRepository.listByCompanyId).toHaveBeenCalledWith({
      companyId: 'valid-company-id',
      search: 'test'
    });
  });
});
