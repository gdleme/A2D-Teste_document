import { TaskStatuses } from 'database';
import { CompanyBuilder } from 'src/modules/companies/helpers/CompaniesBuilder';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeCompanyDepartmentProjectsRepository } from 'src/modules/companies/repositories/CompanyDepartmentProjectsRepository/fakes/FakeCompanyDepartmentProjects.repository';
import { FakeCompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/fakes/FakeCompanyDepartments.repository';
import { FakeGovernancesRepository } from 'src/modules/corporate/governance/repositories/GovernancesRepository/fakes/governance.repository.fake';
import type { ICreateProjectDTO } from 'src/modules/projects/dtos/ICreateProjectDTO';
import { ProjectBuilder } from 'src/modules/projects/helpers/ProjectBuilder';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import { ProjectService } from 'src/modules/projects/services/project.service';
import { ScopeBuilder } from 'src/modules/scopes/helpers/scopeBuilder';
import { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import { TaskBuilder } from 'src/modules/tasks/helpers/tasksBuilder';
import { FakeTaskDocumentsRepository } from 'src/modules/tasks/repositories/TaskDocumentsRepository/fake/FakeTaskDocumentsRepository';
import { FakeTaskPendenciesRepository } from 'src/modules/tasks/repositories/TaskPendenciesRepository/fakes/FakeTaskPendenciesRepository';
import { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import { UserBuilder } from 'src/modules/users/helpers/usersBuilder';
import { FakeUserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/fakes/FakeUserDepartments.repository';
import { FakeUserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/fakes/FakeUserProjects.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  let dashboardService: DashboardService;
  let fakeTaskRepository: FakeTaskRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let fakeProjectRepository: FakeProjectRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeGovernancesRepository: FakeGovernancesRepository;
  let fakeCompanyDepartmentsRepository: FakeCompanyDepartmentsRepository;
  let fakeUserDepartmentsRepository: FakeUserDepartmentsRepository;
  let fakeScopeRepository: FakeScopeRepository;
  let fakeTaskPendenciesRepository: FakeTaskPendenciesRepository;
  let fakeTaskDocumentsRepository: FakeTaskDocumentsRepository;
  let fakeCompanyDepartmentProjectsRepository: FakeCompanyDepartmentProjectsRepository;
  let fakeUserProjectsRepository: FakeUserProjectsRepository;
  let projectService: ProjectService;

  beforeEach(() => {
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeGovernancesRepository = new FakeGovernancesRepository();
    fakeUserDepartmentsRepository = new FakeUserDepartmentsRepository();
    fakeCompanyDepartmentsRepository = new FakeCompanyDepartmentsRepository(
      fakeUserDepartmentsRepository
    );
    fakeScopeRepository = new FakeScopeRepository();
    fakeTaskPendenciesRepository = new FakeTaskPendenciesRepository();
    fakeTaskDocumentsRepository = new FakeTaskDocumentsRepository();
    fakeCompanyDepartmentProjectsRepository = new FakeCompanyDepartmentProjectsRepository();
    fakeUserProjectsRepository = new FakeUserProjectsRepository();
    fakeTaskRepository = new FakeTaskRepository(
      fakeUsersRepository,
      fakeCompaniesRepository,
      fakeScopeRepository,
      fakeProjectRepository,
      fakeUserProjectsRepository
    );
    fakeProjectRepository = new FakeProjectRepository(
      fakeCompaniesRepository,
      fakeUsersRepository,
      fakeScopeRepository,
      fakeTaskRepository,
      fakeTaskPendenciesRepository,
      fakeTaskDocumentsRepository,
      fakeCompanyDepartmentProjectsRepository,
      fakeUserProjectsRepository
    );
    fakeTaskRepository = new FakeTaskRepository(
      fakeUsersRepository,
      fakeCompaniesRepository,
      fakeScopeRepository,
      fakeProjectRepository,
      fakeUserProjectsRepository
    );
    projectService = new ProjectService(
      fakeProjectRepository,
      fakeCompaniesRepository,
      fakeUsersRepository,
      fakeCompanyDepartmentsRepository
    );

    dashboardService = new DashboardService(
      fakeUsersRepository,
      fakeProjectRepository,
      fakeTaskRepository,
      fakeCompaniesRepository,
      fakeGovernancesRepository,
      projectService
    );
  });

  describe('dashboardA2', () => {
    it('should return dashboard a2 data', async () => {
      await Promise.all([
        fakeUsersRepository.create(new UserBuilder(1).build()),
        fakeProjectRepository.create(new ProjectBuilder(1).build() as ICreateProjectDTO),
        fakeTaskRepository.create(new TaskBuilder(1).setStatus(TaskStatuses.OPEN).build()),
        fakeTaskRepository.create(new TaskBuilder(1).setStatus(TaskStatuses.IN_PROGRESS).build())
      ]);

      const dashboard = await dashboardService.dashboardA2();

      expect(dashboard).toEqual({
        users: 1,
        projects: 1,
        task: { open: 1, inProgress: 1, completed: 0 }
      });
    });
  });

  describe('dashboardCustomer', () => {
    it('should return dashboard customer data', async () => {
      const company = await fakeCompaniesRepository.create(new CompanyBuilder(1).build());
      const user = await fakeUsersRepository.create(
        new UserBuilder(1).setCompanyId(company.id).build()
      );
      const project = await fakeProjectRepository.create(
        new ProjectBuilder(1).setCompanyId(company.id).build() as ICreateProjectDTO
      );
      const scope = await fakeScopeRepository.create(
        new ScopeBuilder(1).setProjectId(project.id).build()
      );
      const taskOpen = await fakeTaskRepository.create(
        new TaskBuilder(1).setScopeId(scope.id).setStatus(TaskStatuses.OPEN).build()
      );
      const taskInProgress = await fakeTaskRepository.create(
        new TaskBuilder(1).setScopeId(scope.id).setStatus(TaskStatuses.IN_PROGRESS).build()
      );

      await fakeUserProjectsRepository.create({ userId: user.id, projectId: project.id });

      const dashboard = await dashboardService.dashboardCustomer({ userId: user.idNav });

      expect(dashboard.company).toEqual(company);
      expect(dashboard.projects).toStrictEqual(
        expect.arrayContaining([expect.objectContaining({ id: project.id })])
      );
      expect(dashboard.tasks).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({ id: taskOpen.id }),
          expect.objectContaining({ id: taskInProgress.id })
        ])
      );
    });
  });
});
