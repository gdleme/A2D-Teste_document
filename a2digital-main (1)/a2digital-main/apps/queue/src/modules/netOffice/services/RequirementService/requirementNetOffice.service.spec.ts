import { BadRequestException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { TaskStatuses } from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { Requirement } from 'src/modules/requirements/entities/Requirement';
import { FakeRequirementRepository } from 'src/modules/requirements/repositories/fakes/FakeRequirement.repository';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import type { Task } from 'src/modules/tasks/entities/Task';
import { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import type {
  IApiProvider,
  IApiProviderResponse
} from 'src/shared/providers/APIs/models/IApiProvider';
import type { IRequirement } from '../../dtos/IRequirement';
import { RequirementNetOfficeService } from './requirementNetOffice.service';

const apiProviderMock: IApiProvider = {
  get: jest.fn(),
  post: jest.fn()
};

const mockGet = (returnValue: IApiProviderResponse<unknown>) => {
  (apiProviderMock.get as jest.Mock).mockResolvedValue(returnValue);
};

const requirementData: Requirement = {
  id: '1',
  file: '',
  secao: 'os',
  secao_id: 'any_task_external_id',
  board_step: '0',
  board_position: '0',
  funcionarios_id: '267',
  status: '1',
  json_data: '',
  ca_10: 'any_requirement_title',
  ca_11: '',
  ca_12: ''
};

const mockRequirementData: IRequirement = {
  data: [requirementData]
};

const mockResponse = {
  statusCode: 200,
  body: mockRequirementData,
  error: null
};

describe('RequirementNetOfficeService', () => {
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeProjectRepository: FakeProjectRepository;
  let fakeScopeRepository: FakeScopeRepository;
  let fakeInstitutionsRepository: FakeInstitutionsRepository;
  let fakeTaskRepository: FakeTaskRepository;
  let fakeRequirementRepository: FakeRequirementRepository;
  let iApiProvider: IApiProvider;

  let requirementNetOfficeService: RequirementNetOfficeService;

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
    fakeRequirementRepository = new FakeRequirementRepository();
    iApiProvider = apiProviderMock;

    requirementNetOfficeService = new RequirementNetOfficeService(
      iApiProvider,
      fakeTaskRepository,
      fakeRequirementRepository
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

  describe('getRequirements', () => {
    it('should fetch requirement successfully', async () => {
      mockGet(mockResponse);

      const result = await requirementNetOfficeService.getRequirements(requirementData['secao_id']);

      expect(result).toEqual(mockResponse.body);
    });

    it('should search for requirement successfully and return empty if no requirement are found', async () => {
      const mockunsuccessResponse = {
        statusCode: 200,
        body: {},
        error: null
      };

      mockGet(mockunsuccessResponse);

      const result = await requirementNetOfficeService.getRequirements(requirementData['secao_id']);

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
        await requirementNetOfficeService.getRequirements(requirementData['secao_id']);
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
        await requirementNetOfficeService.getRequirements(requirementData['secao_id']);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Bad Request');
      }
    });
  });

  describe('createRequirement', () => {
    it('should create a requirement successfully', async () => {
      const requirement = await requirementNetOfficeService.createRequirement(
        requirementData,
        task.externalId
      );

      expect(requirement).toBeDefined();
      expect(requirement).toStrictEqual(
        expect.objectContaining({
          title: requirementData.ca_10,
          taskId: task.id
        })
      );
    });

    it('should throw an error when trying to create a requirement for a non-existent task', async () => {
      expect.assertions(2);

      try {
        await requirementNetOfficeService.createRequirement(requirementData, 'non-existing-task');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Task with external id = non-existing-task not found'
        );
      }
    });
  });
});
