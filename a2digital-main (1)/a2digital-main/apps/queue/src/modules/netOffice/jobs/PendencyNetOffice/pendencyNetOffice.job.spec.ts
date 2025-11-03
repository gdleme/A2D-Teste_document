import type { Queue } from 'bullmq';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import { FakePendenciesRepository } from 'src/modules/pendencies/repositories/fakes/FakePendency.repository';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import type { Task } from 'src/modules/tasks/entities/Task';
import { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import type { PendencyNetOfficeService, TicketNetOfficeService } from '../../services';
import { PendencyNetOfficeJob } from './pendencyNetOffice.job';

describe('PendencyNetOfficeJob', () => {
  let job: PendencyNetOfficeJob;
  let fakePendenciesRepository: FakePendenciesRepository;
  let fakeInstitutionsRepository: FakeInstitutionsRepository;
  let fakeTaskRepository: FakeTaskRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeProjectRepository: FakeProjectRepository;
  let fakeScopeRepository: FakeScopeRepository;

  let company: Company;
  let project: Project;
  let scope: Scope;
  let task: Task;

  const mockPendencyService = {
    getPendencies: jest.fn()
  };
  const mockTicketService = {
    getTickets: jest.fn()
  };
  const mockCreatePendencyNetOfficeQueue = {
    add: jest.fn()
  };
  const mockUpdatePendencyNetOfficeQueue = {
    add: jest.fn()
  };

  beforeEach(async () => {
    fakePendenciesRepository = new FakePendenciesRepository();
    fakeInstitutionsRepository = new FakeInstitutionsRepository();
    fakeTaskRepository = new FakeTaskRepository(fakeInstitutionsRepository);
    fakeCompaniesRepository = new FakeCompaniesRepository();
    fakeProjectRepository = new FakeProjectRepository(fakeCompaniesRepository);
    fakeScopeRepository = new FakeScopeRepository(fakeProjectRepository, fakeTaskRepository);

    job = new PendencyNetOfficeJob(
      mockPendencyService as unknown as PendencyNetOfficeService,
      mockTicketService as unknown as TicketNetOfficeService,
      fakePendenciesRepository,
      fakeTaskRepository,
      mockCreatePendencyNetOfficeQueue as unknown as Queue,
      mockUpdatePendencyNetOfficeQueue as unknown as Queue
    );

    company = await fakeCompaniesRepository.create({
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    });

    project = await fakeProjectRepository.create({
      title: 'any_project_title',
      status: EProjectStatus.OPENING,
      externalId: 'any_project_external_id',
      pending: false,
      companyId: company.id
    });

    scope = await fakeScopeRepository.create({
      title: 'any_scope_title',
      externalId: 'any_scope_external_id',
      projectId: project.id
    });

    task = await fakeTaskRepository.create({
      title: 'any_task_title',
      description: 'any_task_description',
      externalId: 'any_task_external_id',
      scopeId: scope.id,
      status: 'OPEN'
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('executeJob › should add a pendency for creation to the queue if it does not exist', async () => {
    const mockPendencyFromTicket = {
      id: '1',
      file: '',
      secao: 'os',
      secao_id: 'any_task_external_id',
      board_step: '0',
      board_position: '0',
      funcionarios_id: '267',
      status: '1',
      json_data: '',
      ca_525: '2024-01-29',
      ca_526: 'any_pendency',
      ca_527: 'pendencia',
      ca_1750: ''
    };

    mockPendencyService.getPendencies.mockResolvedValue({ data: [mockPendencyFromTicket] });

    await job.executeJob();

    expect(mockCreatePendencyNetOfficeQueue.add).toHaveBeenCalledWith('CreatePendencyNetOffice', {
      item: mockPendencyFromTicket
    });
  });

  it('executeJob › should add pendency to update queue if found and different', async () => {
    await fakePendenciesRepository.create({
      externalId: '1',
      issueAt: new Date(),
      taskId: task.id,
      title: 'any_task_pendency'
    });

    const mockPendencyFromTicket = {
      id: '1',
      file: '',
      secao: 'os',
      secao_id: 'any_task_external_id',
      board_step: '0',
      board_position: '0',
      funcionarios_id: '267',
      status: '1',
      json_data: '',
      ca_525: '2024-01-29',
      ca_526: 'any_pendency_title',
      ca_527: 'pendencia',
      ca_1750: ''
    };

    mockPendencyService.getPendencies.mockResolvedValue({ data: [mockPendencyFromTicket] });

    await job.executeJob();

    expect(mockUpdatePendencyNetOfficeQueue.add).toHaveBeenCalledWith('UpdatePendencyNetOffice', {
      item: mockPendencyFromTicket
    });
  });

  it('executeJob › should update the protocol in the task when a protocol is returned from NetOffice', async () => {
    const mockPendencyFromTicket = {
      id: '1',
      file: '',
      secao: 'os',
      secao_id: 'any_task_external_id',
      board_step: '0',
      board_position: '0',
      funcionarios_id: '267',
      status: '1',
      json_data: '',
      ca_525: '2024-01-29',
      ca_526: 'any_protocol_number',
      ca_527: 'protocolo',
      ca_1750: ''
    };

    mockPendencyService.getPendencies.mockResolvedValue({ data: [mockPendencyFromTicket] });

    await job.executeJob();

    const updatedTask = await fakeTaskRepository.findByExternalId('any_task_external_id');
    const protocoled = new Date(mockPendencyFromTicket.ca_525).toISOString();

    expect(updatedTask.protocol).toBe(mockPendencyFromTicket.ca_526);
    expect(updatedTask.protocoled).toEqual(new Date(protocoled));
  });
});
