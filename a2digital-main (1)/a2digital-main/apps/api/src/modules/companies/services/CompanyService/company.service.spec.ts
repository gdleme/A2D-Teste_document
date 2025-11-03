import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import type { ICreateCompanyDTO } from '../../dtos';
import { FakeCompaniesRepository } from '../../repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { CompanyService } from './company.service';

const companyData: ICreateCompanyDTO = {
  name: 'any_name',
  document: 'any_document',
  externalId: 'any_external_id'
};

describe('CompanyService', () => {
  let fakeUsersRepository: FakeUsersRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;

  let companyService: CompanyService;

  beforeAll(async () => {
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);

    companyService = new CompanyService(fakeCompaniesRepository);

    await fakeCompaniesRepository.create(companyData);
  });

  describe('findAll', () => {
    it('should be able log in', async () => {
      const companies = await companyService.findAll();

      expect(companies).toStrictEqual(
        expect.arrayContaining([expect.objectContaining({ name: companyData.name })])
      );
    });
  });
});
