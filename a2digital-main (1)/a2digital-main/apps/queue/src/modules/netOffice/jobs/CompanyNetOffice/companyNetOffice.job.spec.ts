import type { Queue } from 'bullmq';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { CompanyNetOfficeService } from '../../services';
import { CompanyNetOfficeJob } from './companyNetOffice.job';

describe('CompanyNetOfficeJob', () => {
  let job: CompanyNetOfficeJob;
  let fakeCompaniesRepository: FakeCompaniesRepository;

  const mockCompanyService = {
    getCompanies: jest.fn()
  };
  const mockCreateCompanyNetOfficeQueue = {
    add: jest.fn()
  };
  const mockUpdateCompanyNetOfficeQueue = {
    add: jest.fn()
  };

  beforeEach(() => {
    fakeCompaniesRepository = new FakeCompaniesRepository();
    job = new CompanyNetOfficeJob(
      mockCompanyService as unknown as CompanyNetOfficeService,
      fakeCompaniesRepository,
      mockCreateCompanyNetOfficeQueue as unknown as Queue,
      mockUpdateCompanyNetOfficeQueue as unknown as Queue
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('executeJob › should add company to create queue if not found', async () => {
    const mockCompany = {
      id: '1',
      nome: 'Company Name',
      documento: '12345'
    };
    const mockCompanyFromService = {
      id: '1',
      nome: 'Company Name',
      documento: '12345'
    };

    mockCompanyService.getCompanies.mockResolvedValue([mockCompanyFromService]);

    await job.executeJob();

    expect(mockCreateCompanyNetOfficeQueue.add).toHaveBeenCalledWith('CreateCompanyNetOffice', {
      item: mockCompany
    });
  });

  it('executeJob › should add company to update queue if found and different', async () => {
    const mockExistingCompany = {
      id: '1',
      nome: 'Company Name',
      documento: '12345'
    };

    const company = await fakeCompaniesRepository.create({
      name: mockExistingCompany.nome,
      document: mockExistingCompany.documento,
      externalId: mockExistingCompany.id
    });

    const mockCompanyFromService = {
      id: '1',
      nome: 'Updated Company Name',
      documento: '54321'
    };

    mockCompanyService.getCompanies.mockResolvedValue([mockCompanyFromService]);

    await job.executeJob();

    expect(mockUpdateCompanyNetOfficeQueue.add).toHaveBeenCalledWith('UpdateCompanyNetOffice', {
      item: mockCompanyFromService,
      company: company
    });
  });
});
