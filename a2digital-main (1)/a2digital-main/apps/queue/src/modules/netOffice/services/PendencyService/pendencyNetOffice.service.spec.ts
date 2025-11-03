import { BadRequestException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { TaskStatuses } from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import type { Pendency } from 'src/modules/pendencies/entities/Pendency';
import { FakePendenciesRepository } from 'src/modules/pendencies/repositories/fakes/FakePendency.repository';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import type { Task } from 'src/modules/tasks/entities/Task';
import { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import type {
  IApiProvider,
  IApiProviderResponse
} from 'src/shared/providers/APIs/models/IApiProvider';
import type { IPendency } from '../../dtos/IPendency';
import { PendencyNetOfficeService } from './pendencyNetOffice.service';

const apiProviderMock: IApiProvider = {
  get: jest.fn(),
  post: jest.fn()
};

const clientMock: ClientProxy = {
  emit: jest.fn()
} as unknown as ClientProxy;

const mockGet = (returnValue: IApiProviderResponse<unknown>) => {
  (apiProviderMock.get as jest.Mock).mockResolvedValue(returnValue);
};

const pendencyData: Pendency = {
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

const mockPendencyData: IPendency = {
  data: [pendencyData]
};

const mockResponse = {
  statusCode: 200,
  body: mockPendencyData,
  error: null
};

describe('PendencyNetOfficeService', () => {
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeProjectRepository: FakeProjectRepository;
  let fakeScopeRepository: FakeScopeRepository;
  let fakeInstitutionsRepository: FakeInstitutionsRepository;
  let fakeTaskRepository: FakeTaskRepository;
  let fakePendenciesRepository: FakePendenciesRepository;
  let iApiProvider: IApiProvider;
  let clientProxy: ClientProxy;

  let pendencyNetOfficeService: PendencyNetOfficeService;

  let company: Company;
  let project: Project;
  let scope: Scope;
  let task: Task;

  beforeEach(async () => {
    fakeCompaniesRepository = new FakeCompaniesRepository();
    fakeProjectRepository = new FakeProjectRepository(fakeCompaniesRepository);
    fakeInstitutionsRepository = new FakeInstitutionsRepository();
    fakeTaskRepository = new FakeTaskRepository(fakeInstitutionsRepository);
    fakeScopeRepository = new FakeScopeRepository(fakeProjectRepository, fakeTaskRepository);
    fakePendenciesRepository = new FakePendenciesRepository();
    iApiProvider = apiProviderMock;
    clientProxy = clientMock;

    pendencyNetOfficeService = new PendencyNetOfficeService(
      iApiProvider,
      fakeTaskRepository,
      fakePendenciesRepository,
      clientProxy
    );

    company = await fakeCompaniesRepository.create({
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    });

    project = await fakeProjectRepository.create({
      title: 'any_project_title',
      externalId: 'any_project_external_id',
      pending: false,
      status: EProjectStatus.OPENING,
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
      status: TaskStatuses.OPEN
    });
  });

  describe('getPendencies', () => {
    it('should fetch pendencies successfully', async () => {
      mockGet(mockResponse);

      const result = await pendencyNetOfficeService.getPendencies(pendencyData['secao_id']);

      expect(result).toEqual(mockResponse.body);
    });

    it('should search for pendencies successfully and return empty if no pendencies are found', async () => {
      const mockunsuccessResponse = {
        statusCode: 200,
        body: {},
        error: null
      };

      mockGet(mockunsuccessResponse);

      const result = await pendencyNetOfficeService.getPendencies(pendencyData['secao_id']);

      expect(result).toEqual({ data: [] });
    });

    it('should throw UnauthorizedException when API returns 401', async () => {
      const mockunsuccessResponse = {
        statusCode: 401,
        body: { data: [{ error: 'Não autorizado' }] },
        error: null
      };

      mockGet(mockunsuccessResponse);

      expect.assertions(2);

      try {
        await pendencyNetOfficeService.getPendencies(pendencyData['secao_id']);
      } catch (error) {
        expect(error).toBeInstanceOf(UnauthorizedException);
        expect(error).toHaveProperty('message', 'Unauthorized access');
      }
    });

    it('should throw NotFoundException when API returns 404', async () => {
      const mockunsuccessResponse = {
        statusCode: 400,
        body: { data: [{ error: 'Bad request' }] },
        error: null
      };

      mockGet(mockunsuccessResponse);

      expect.assertions(2);

      try {
        await pendencyNetOfficeService.getPendencies(pendencyData['secao_id']);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Bad Request');
      }
    });
  });

  describe('createPendency', () => {
    it('should create a pendency successfully', async () => {
      const clientMockSpy = jest.spyOn(clientMock, 'emit');
      const pendency = await pendencyNetOfficeService.createPendency(pendencyData);

      expect(pendency).toBeDefined();
      expect(pendency).toStrictEqual(
        expect.objectContaining({
          title: pendencyData.ca_526,
          issueAt: new Date(pendencyData.ca_525),
          externalId: pendencyData.id,
          taskId: task.id
        })
      );
      expect(clientMockSpy).toHaveBeenCalledTimes(1);
      expect(clientMockSpy).toHaveBeenCalledWith('taskPendencyCreation', {
        taskPendencyId: pendency.id
      });
    });

    it('should throw an error when trying to create a pendency for a non-existent task', async () => {
      expect.assertions(2);

      try {
        await pendencyNetOfficeService.createPendency({
          ...pendencyData,
          secao_id: 'non-existing-task'
        });
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Task with external id = non-existing-task not found'
        );
      }
    });
  });

  describe('updatePendency', () => {
    it('should update a pendency successfully', async () => {
      await fakePendenciesRepository.create({
        externalId: '1',
        taskId: task.id,
        title: 'existing_task_pendency_title',
        issueAt: new Date()
      });

      const updatedPendency = await pendencyNetOfficeService.updatePendency(pendencyData);

      expect(updatedPendency).toStrictEqual(
        expect.objectContaining({
          title: pendencyData.ca_526
        })
      );
    });

    it('should throw an error when trying to update a pendency for a non-existent task', async () => {
      expect.assertions(2);

      try {
        await pendencyNetOfficeService.updatePendency({
          ...pendencyData,
          secao_id: 'non-existing-task'
        });
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Task with external id = non-existing-task not found'
        );
      }
    });

    it('should throw an error when trying to update a non-existent pendency', async () => {
      expect.assertions(2);

      try {
        await pendencyNetOfficeService.updatePendency(pendencyData);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          `Task pendency with external id = ${pendencyData.id} not found`
        );
      }
    });
  });
});
