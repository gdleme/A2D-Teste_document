import { randomUUID } from 'crypto';
import { type Log, LogEvents } from 'database';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { FakeCompanyDepartmentProjectsRepository } from 'src/modules/companies/repositories/CompanyDepartmentProjectsRepository/fakes/FakeCompanyDepartmentProjects.repository';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import type { FakeTaskDocumentsRepository } from 'src/modules/tasks/repositories/TaskDocumentsRepository/fake/FakeTaskDocumentsRepository';
import type { FakeTaskPendenciesRepository } from 'src/modules/tasks/repositories/TaskPendenciesRepository/fakes/FakeTaskPendenciesRepository';
import type { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import { FakeUserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/fakes/FakeUserDepartments.repository';
import type { FakeUserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/fakes/FakeUserProjects.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { FakeLogRepository } from '../../repositories/LogsRepository/fakes/FakeLog.repository';
import { ReportsAccessService } from './reports-access.service';

describe('ReportsAccessService', () => {
  let fakeLogRepository: FakeLogRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let fakeProjectRepository: FakeProjectRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let scopesRepository: FakeScopeRepository;
  let tasksRepository: FakeTaskRepository;
  let taskPendenciesRepository: FakeTaskPendenciesRepository;
  let taskDocumentsRepository: FakeTaskDocumentsRepository;
  let companyDepartmentProjectsRepository: FakeCompanyDepartmentProjectsRepository;
  let userProjectsRepository: FakeUserProjectsRepository;
  let userDepartmentsRepository: FakeUserDepartmentsRepository;
  let reportsAccessService: ReportsAccessService;

  beforeEach(() => {
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    userDepartmentsRepository = new FakeUserDepartmentsRepository();
    fakeProjectRepository = new FakeProjectRepository(
      fakeCompaniesRepository,
      fakeUsersRepository,
      scopesRepository,
      tasksRepository,
      taskPendenciesRepository,
      taskDocumentsRepository,
      companyDepartmentProjectsRepository,
      userProjectsRepository
    );
    fakeLogRepository = new FakeLogRepository();

    reportsAccessService = new ReportsAccessService(
      fakeLogRepository,
      fakeUsersRepository,
      fakeProjectRepository,
      fakeCompaniesRepository,
      userDepartmentsRepository
    );
  });

  describe('Case GetAllReports', () => {
    it('should fetch user and company access reports correctly', async () => {
      const log1: Log = {
        id: 1,
        idNav: randomUUID(),
        userId: 1,
        companyId: 1,
        projectId: null,
        projectName: null,
        companyName: 'Company A',
        userName: 'User A',
        event: LogEvents.LOGIN,
        createdAt: new Date('2024-09-10T10:00:00Z'),
        updatedAt: new Date('2024-09-10T10:00:00Z')
      };
      const log2: Log = {
        id: 2,
        userId: 2,
        companyId: 2,
        projectId: null,
        projectName: null,
        idNav: randomUUID(),
        companyName: 'Company B',
        userName: 'User B',
        event: LogEvents.LOGIN,
        createdAt: new Date('2024-08-15T10:00:00Z'),
        updatedAt: new Date('2024-08-15T10:00:00Z')
      };

      await fakeLogRepository.create(log1);
      await fakeLogRepository.create(log2);

      jest.spyOn(fakeUsersRepository, 'findUsersCount').mockResolvedValue({
        currentMonth: 10,
        previousMonth: 5,
        activeCount: 50
      });

      jest.spyOn(fakeCompaniesRepository, 'getTopCompaniesAndOrders').mockResolvedValue({
        id: 1,
        companyName: 'Company B',
        totalProjects: 10,
        ongoingProjects: 3,
        completedProjects: 7
      });

      const result = await reportsAccessService.fetchUserAndCompanyAccessReports();

      expect(result.user.currentMonth).toBe(10);
      expect(result.user.previousMonth).toBe(5);
      expect(result.user.activeTotal).toBe(50);

      expect(result.userAccess.currentMonth).toBe(1);
      expect(result.userAccess.previousMonth).toBe(1);

      expect(result.companyAccess.name).toBe('Company A');
      expect(result.companyAccess.currentMonth).toBe(1);
      expect(result.companyAccess.accessTotal).toBe(1);

      expect(result.company.name).toBe('Company B');
      expect(result.company.projectTotal).toBe(10);
      expect(result.company.ongoingProjects).toBe(3);
      expect(result.company.completedProjects).toBe(7);
    });
  });
});
