import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { Roles, UserProjectRole, UserTypes } from 'database';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import { CompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/implementations/Companies.repository';
import type { ICompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';
import type { IGovernancesRepository } from 'src/modules/corporate/governance/repositories/GovernancesRepository/governance.repository.interface';
import { GovernancesRepository } from 'src/modules/corporate/governance/repositories/GovernancesRepository/implementations/governance.repository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import { ProjectRepository } from 'src/modules/projects/repositories/implementations/ProjectRepository';
import {
  type IReportsRepository,
  ReportsRepository
} from 'src/modules/reports/storage/repositories/ReportsRepository';
import type { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import type { IUserDepartmentsRepository } from '../repositories/UserDepartmentsRepository/IUserDepartments.repository';
import type { IUserGovernancesRepository } from '../repositories/UserGovernancesRepository/IUserGovernancesRepository';
import { UserGovernancesRepository } from '../repositories/UserGovernancesRepository/implementations/UserGovernancesRepository';
import type { IUserProjectsRepository } from '../repositories/UserProjectsRepository/IUserProjects.repository';
import { UserProjectsRepository } from '../repositories/UserProjectsRepository/implementations/UserProjects.repository';
import type { IUsersRepository } from '../repositories/UsersRepository/IUsers.repository';
import { UsersRepository } from '../repositories/UsersRepository/implementations/Users.repository';
import type { IUserService } from './user.interface';
import { UserService } from './user.service';

describe('UserService', () => {
  let usersRepository: IUsersRepository;
  let companiesRepository: ICompaniesRepository;
  let companyDepartmentsRepository: ICompanyDepartmentsRepository;
  let userProjectsRepository: IUserProjectsRepository;
  let projectsRepository: IProjectRepository;
  let userDepartmentsRepository: IUserDepartmentsRepository;
  let governancesRepository: IGovernancesRepository;
  let userGovernancesRepository: IUserGovernancesRepository;
  let xlsxService: XlsxService;
  let client: ClientProxy;
  let reportsRepository: IReportsRepository;

  let service: IUserService;

  beforeEach(() => {
    usersRepository = new UsersRepository(undefined);
    companiesRepository = new CompaniesRepository(undefined);
    projectsRepository = new ProjectRepository(undefined);
    governancesRepository = new GovernancesRepository(undefined);
    userProjectsRepository = new UserProjectsRepository(undefined);
    userGovernancesRepository = new UserGovernancesRepository(undefined);
    reportsRepository = new ReportsRepository(undefined);
    client = { emit: jest.fn() } as unknown as ClientProxy;

    service = new UserService(
      usersRepository,
      companiesRepository,
      companyDepartmentsRepository,
      userProjectsRepository,
      projectsRepository,
      userDepartmentsRepository,
      governancesRepository,
      userGovernancesRepository,
      reportsRepository,
      xlsxService,
      client
    );
  });

  describe('[Create]', () => {
    it('should create a new user and assign projects and governance', async () => {
      process.env.DOMAIN_FROM_A2_USER = 'a2domain.com';

      const params = {
        email: 'test@a2domain.com',
        name: 'Test User',
        companyId: 'company-id-nav',
        projectIds: ['project-1'],
        role: Roles.VISITOR,
        shareGovernance: true,
        projectRole: UserProjectRole.ADMIN
      };

      const mockCompany = { id: 1 };
      const mockUser = { id: 123, email: params.email };
      const mockProject = { id: 10 };
      const mockGovernances = [{ id: 101 }, { id: 102 }];

      usersRepository.findUserByEmail = jest.fn().mockResolvedValue(null);
      usersRepository.create = jest.fn().mockResolvedValue(mockUser);
      companiesRepository.findByIdNav = jest.fn().mockResolvedValue(mockCompany);
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(mockProject);
      governancesRepository.findByOwnerId = jest.fn().mockResolvedValue(mockGovernances);
      userProjectsRepository.create = jest.fn();
      userGovernancesRepository.createMany = jest.fn();

      await service.create(params);

      expect(companiesRepository.findByIdNav).toHaveBeenCalledWith(params.companyId);
      expect(usersRepository.create).toHaveBeenCalledWith({
        email: params.email,
        name: params.name,
        type: 'A2',
        role: params.role,
        companyId: undefined
      });

      expect(userProjectsRepository.create).toHaveBeenCalledWith([
        { userId: mockUser.id, projectId: mockProject.id, role: params.projectRole }
      ]);

      expect(userGovernancesRepository.createMany).toHaveBeenCalledWith([
        { userId: mockUser.id, governanceId: 101, role: params.role },
        { userId: mockUser.id, governanceId: 102, role: params.role }
      ]);

      expect(client.emit).toHaveBeenCalledWith('userCreation', { email: mockUser.email });
    });

    it('should throw NotFoundException if company not found', async () => {
      usersRepository.findUserByEmail = jest.fn().mockResolvedValue(null);
      companiesRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      await expect(
        service.create({ email: 'x@x.com', name: 'name', companyId: 'invalid-id', role: 'ADMIN' })
      ).rejects.toThrow(NotFoundException);
    });

    it('should not assign governance if role is ADMIN', async () => {
      const user = { id: 1, email: 'admin@x.com' };
      const company = { id: 10 };

      usersRepository.findUserByEmail = jest.fn().mockResolvedValue(null);
      usersRepository.create = jest.fn().mockResolvedValue(user);
      companiesRepository.findByIdNav = jest.fn().mockResolvedValue(company);
      userGovernancesRepository.createMany = jest.fn();

      await service.create({
        email: user.email,
        name: 'Admin User',
        role: 'ADMIN',
        companyId: 'company-id',
        shareGovernance: true
      });

      expect(userGovernancesRepository.createMany).not.toHaveBeenCalled();
    });
  });

  describe('[FindByUserId]', () => {
    it('should return user with userProjects if preload includes userProjects', async () => {
      const mockUser = {
        id: '123',
        name: 'Test User',
        userProjects: [
          {
            role: 'MANAGER',
            project: { idNav: 'p1', title: 'Project 1' }
          }
        ]
      };

      usersRepository.findUserById = jest.fn().mockResolvedValue(mockUser);

      const result = await service.findById('123', ['userProjects']);

      expect(usersRepository.findUserById).toHaveBeenCalledWith('123', {
        userProjects: {
          select: {
            role: true,
            project: { select: { idNav: true, title: true } }
          }
        }
      });

      expect(result).toEqual(mockUser);
    });

    it('should return user without userProjects if preload is empty', async () => {
      const mockUser = { id: '123', name: 'Test User' };

      usersRepository.findUserById = jest.fn().mockResolvedValue(mockUser);

      const result = await service.findById('123', []);

      expect(usersRepository.findUserById).toHaveBeenCalledWith('123', {});
      expect(result).toEqual(mockUser);
    });

    it('should throw NotFoundException if user does not exist', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue(null);

      await expect(service.findById('invalid-id', [])).rejects.toThrow(NotFoundException);
    });
  });

  describe('[FindAll]', () => {
    it('should call usersRepository.list with companyId when userType is CUSTOMER', async () => {
      const mockUser = { id: '123', companyId: 99 };

      service.findById = jest.fn().mockResolvedValue(mockUser);

      const params: IUserService.FindAllParams = {
        userType: UserTypes.CUSTOMER,
        userId: '123',
        per: '10',
        page: '1',
        name: 'John',
        include: 'userProjects'
      };

      const expectedResult = [{ id: 'u1' }, { id: 'u2' }];
      usersRepository.list = jest.fn().mockResolvedValue(expectedResult);

      const result = await service.findAll(params);

      expect(service.findById).toHaveBeenCalledWith('123', []);
      expect(usersRepository.list).toHaveBeenCalledWith({
        companyId: 99,
        per: '10',
        page: '1',
        name: 'John',
        include: 'userProjects',
        userType: UserTypes.CUSTOMER
      });

      expect(result).toEqual(expectedResult);
    });

    it('should call usersRepository.list with undefined companyId when userType is not CUSTOMER', async () => {
      const params = {
        userType: UserTypes.A2,
        userId: '999',
        per: '20',
        page: '2',
        name: ''
      };

      const expectedResult = [{ id: 'u3' }];
      usersRepository.list = jest.fn().mockResolvedValue(expectedResult);

      const result = await service.findAll(params);

      expect(usersRepository.list).toHaveBeenCalledWith({
        companyId: undefined,
        per: '20',
        page: '2',
        name: '',
        userType: UserTypes.A2
      });

      expect(result).toEqual(expectedResult);
    });
  });

  describe('[Update]', () => {
    it('should update user and manage project additions and removals', async () => {
      const userId = 'user-123';
      const existingUser = {
        id: '1',
        idNav: userId,
        email: 'user@email.com',
        userProjects: [
          {
            id: '99',
            role: UserProjectRole.VISITOR,
            project: { idNav: 'proj-1', id: '10' }
          }
        ]
      };

      const params: IUserService.UpdateParams = {
        id: userId,
        name: 'Updated User',
        email: 'updated@email.com',
        role: Roles.MANAGER,
        projects: [{ projectId: 'proj-2', projectRole: UserProjectRole.VISITOR }]
      };

      const projectToAdd = { idNav: 'proj-2', id: 20 };

      service.findById = jest.fn().mockResolvedValue(existingUser);
      projectsRepository.findManyByIds = jest.fn().mockResolvedValue([projectToAdd]);
      usersRepository.update = jest.fn();
      userProjectsRepository.create = jest.fn();
      userProjectsRepository.delete = jest.fn();

      await service.update(params);

      expect(usersRepository.update).toHaveBeenCalledWith(userId, {
        name: 'Updated User',
        email: 'updated@email.com',
        role: Roles.MANAGER,
        companyId: null
      });

      expect(projectsRepository.findManyByIds).toHaveBeenCalledWith(['proj-2']);

      expect(userProjectsRepository.create).toHaveBeenCalledWith([
        { projectId: 20, role: UserProjectRole.VISITOR, userId: '1' }
      ]);

      expect(userProjectsRepository.delete).toHaveBeenCalledWith('99');

      expect(client.emit).toHaveBeenCalledWith('userCreation', { email: 'user@email.com' });
    });

    it('should update ADMIN user and set companyId', async () => {
      const company = { id: 77 };
      const user = { id: 1, idNav: 'user-id', email: 'admin@email.com', userProjects: [] };

      service.findById = jest.fn().mockResolvedValue(user);
      companiesRepository.findByIdNav = jest.fn().mockResolvedValue(company);
      projectsRepository.findManyByIds = jest.fn().mockResolvedValue([]);
      userProjectsRepository.create = jest.fn();
      userProjectsRepository.delete = jest.fn();
      usersRepository.update = jest.fn();

      const params = {
        id: 'user-id',
        name: 'Admin User',
        email: 'admin@email.com',
        role: Roles.ADMIN,
        companyId: 'company-nav-id',
        projects: []
      };

      await service.update(params);

      expect(companiesRepository.findByIdNav).toHaveBeenCalledWith('company-nav-id');

      expect(usersRepository.update).toHaveBeenCalledWith('user-id', {
        name: 'Admin User',
        email: 'admin@email.com',
        role: Roles.ADMIN,
        companyId: 77
      });

      expect(userProjectsRepository.create).not.toHaveBeenCalled();
      expect(userProjectsRepository.delete).not.toHaveBeenCalled();
    });

    it('should throw NotFoundException if company is not found for ADMIN role', async () => {
      const user = { id: 1, idNav: 'user-id', userProjects: [] };
      service.findById = jest.fn().mockResolvedValue(user);
      companiesRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      const params = {
        id: 'user-id',
        name: 'Admin User',
        email: 'admin@email.com',
        role: Roles.ADMIN,
        companyId: 'invalid-company',
        projects: []
      };

      await expect(service.update(params)).rejects.toThrow(NotFoundException);
    });
  });

  describe('[Delete]', () => {
    it('should call usersRepository.delete with user idNav', async () => {
      const userId = 'user-id-123';
      const user = { id: 1, idNav: userId };

      service.findById = jest.fn().mockResolvedValue(user);
      usersRepository.delete = jest.fn().mockResolvedValue(undefined);

      await service.delete(userId);

      expect(service.findById).toHaveBeenCalledWith(userId);
      expect(usersRepository.delete).toHaveBeenCalledWith(userId);
    });

    it('should throw NotFoundException if user does not exist', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue(null);

      await expect(service.findById('invalid-id', [])).rejects.toThrow(NotFoundException);
    });
  });

  describe('[ListReportsByUserId]', () => {
    it('should throw NotFoundException if user does not exist', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue(null);

      await expect(service.listReportsByUserId('invalid-id')).rejects.toThrow(NotFoundException);

      expect(usersRepository.findUserById).toHaveBeenCalledWith('invalid-id');
    });

    it('should return user reports', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 1 });
      reportsRepository.findByCreatedBy = jest.fn().mockResolvedValue([{ id: 1 }, { id: 2 }]);

      const result = await service.listReportsByUserId('1');

      expect(reportsRepository.findByCreatedBy).toHaveBeenCalledWith(1);
      expect(result).toEqual([{ id: 1 }, { id: 2 }]);
      expect(usersRepository.findUserById).toHaveBeenCalledWith('1');
    });
  });
});
