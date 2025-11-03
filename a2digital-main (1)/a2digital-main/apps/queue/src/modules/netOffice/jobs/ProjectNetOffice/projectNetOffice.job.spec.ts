/* eslint-disable camelcase */
import type { Queue } from 'bullmq';
import { addDays } from 'date-fns';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { ICreateProjectDTO } from 'src/modules/projects/dtos/ICreateProjectDTO';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { ProjectNetOfficeService } from '../../services';
import { ProjectNetOfficeJob } from './projectNetOffice.job';

describe('ProjectNetOfficeJob', () => {
  let job: ProjectNetOfficeJob;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeProjectRepository: FakeProjectRepository;
  let company: Company;

  const currentDate = new Date();
  const futureDate = addDays(currentDate, 1);

  const mockProjectService = {
    getProjects: jest.fn()
  };

  const mockCreateProjectNetOfficeQueue = {
    add: jest.fn()
  };

  const mockUpdateProjectNetOfficeQueue = {
    add: jest.fn()
  };

  beforeAll(async () => {
    fakeCompaniesRepository = new FakeCompaniesRepository();
    fakeProjectRepository = new FakeProjectRepository(fakeCompaniesRepository);

    job = new ProjectNetOfficeJob(
      mockProjectService as unknown as ProjectNetOfficeService,
      fakeCompaniesRepository,
      fakeProjectRepository,
      mockCreateProjectNetOfficeQueue as unknown as Queue,
      mockUpdateProjectNetOfficeQueue as unknown as Queue
    );

    company = await fakeCompaniesRepository.create({
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('executeJob › should add project to create in queue if found', async () => {
    const mockProjectFromService = {
      id: '1',
      titulo: 'Project Title',
      aberto: '1',
      cliente_id: company.externalId,
      data_criacao: futureDate.toISOString()
    };

    mockProjectService.getProjects.mockResolvedValue([mockProjectFromService]);

    await job.executeJob();

    expect(mockCreateProjectNetOfficeQueue.add).toHaveBeenCalledWith('CreateProjectNetOffice', {
      item: mockProjectFromService
    });
  });

  it('executeJob › should add project to update queue if found and different', async () => {
    const mockProjectFromService = {
      id: '1',
      titulo: 'Updated Project Title',
      aberto: '0',
      cliente_id: '2',
      data_criacao: futureDate.toISOString()
    };

    const existingProject: ICreateProjectDTO = {
      externalId: '1',
      title: 'Project Title',
      pending: true,
      status: EProjectStatus.OPENING,
      companyId: company.id
    };

    const project = await fakeProjectRepository.create(existingProject);

    mockProjectService.getProjects.mockResolvedValue([mockProjectFromService]);

    await job.executeJob();

    expect(mockUpdateProjectNetOfficeQueue.add).toHaveBeenCalledWith('UpdateProjectNetOffice', {
      item: mockProjectFromService,
      project
    });
  });
});
