import { ConflictException, NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { TaskStatuses, UserProjectRole, UserTypes } from 'database';
import { CompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/implementations/Companies.repository';
import type { ICompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';
import { CompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/implementations/CompanyDepartments.repository';
import type { IReportsRepository } from 'src/modules/reports/storage/repositories/ReportsRepository/IReports.repository';
import { ReportsRepository } from 'src/modules/reports/storage/repositories/ReportsRepository/Reports.repository';

import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { TaskRepository } from 'src/modules/tasks/repositories/TasksRepository/implementations/TaskRepository';
import type { IUserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/IUserProjects.repository';
import { UserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/implementations/UserProjects.repository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { UsersRepository } from 'src/modules/users/repositories/UsersRepository/implementations/Users.repository';
import type { Project } from '../entities/Project';
import type { IProjectRepository } from '../repositories/IProjectRepository';
import { ProjectRepository } from '../repositories/implementations/ProjectRepository';
import type { IProjectService } from './project.interface';
import { ProjectService } from './project.service';

describe('ProjectService', () => {
  let projectsRepository: IProjectRepository;

  let usersRepository: IUsersRepository;
  let companyDepartmentsRepository: ICompanyDepartmentsRepository;
  let userProjectsRepository: IUserProjectsRepository;
  let taskRepository: ITaskRepository;
  let client: ClientProxy;
  let reportsRepository: IReportsRepository;
  let service: IProjectService;

  beforeEach(() => {
    projectsRepository = new ProjectRepository(undefined);
    usersRepository = new UsersRepository(undefined);
    companyDepartmentsRepository = new CompanyDepartmentsRepository(undefined);
    userProjectsRepository = new UserProjectsRepository(undefined);
    taskRepository = new TaskRepository(undefined);
    reportsRepository = new ReportsRepository(undefined);

    client = { emit: jest.fn() } as unknown as ClientProxy;

    service = new ProjectService(
      projectsRepository,
      usersRepository,
      companyDepartmentsRepository,
      userProjectsRepository,
      reportsRepository,
      taskRepository,
      client
    );
  });

  describe('ListAll', () => {
    it('should return all projects with given filters', async () => {
      const filters = { user: {}, page: 1, per: 10 };
      const projects: Project[] = [
        { id: '1', title: 'Project 1' } as any,
        { id: '2', title: 'Project 2' } as any
      ];

      projectsRepository.findAll = jest.fn().mockResolvedValue(projects);

      const result = await service.listAll(filters);

      expect(result).toEqual(projects);
      expect(projectsRepository.findAll).toHaveBeenCalledWith(filters);
    });

    it('should return empty array when no projects match filters', async () => {
      const filters = { user: {}, page: 1, per: 10 };
      projectsRepository.findAll = jest.fn().mockResolvedValue([]);

      const result = await service.listAll(filters);

      expect(result).toEqual([]);
      expect(projectsRepository.findAll).toHaveBeenCalledWith(filters);
    });
  });

  describe('FindById', () => {
    it('should throw if project does not exist', async () => {
      projectsRepository.findByIdAndUserId = jest.fn().mockResolvedValue(null);

      await expect(service.findById({ projectId: 'p1', userId: 'u1' })).rejects.toThrow(
        new NotFoundException('Project with id = p1 not found')
      );
    });

    it('should return project when user and project exist', async () => {
      const mockProject = { id: 'p1', name: 'Test Project' };

      projectsRepository.findByIdAndUserId = jest.fn().mockResolvedValue(mockProject);

      const result = await service.findById({ projectId: 'p1', userId: 'u1' });

      expect(projectsRepository.findByIdAndUserId).toHaveBeenCalledWith(mockProject.id);
      expect(result).toEqual(mockProject);
    });
  });

  describe('AssignUserToProject', () => {
    it('should throw if project does not exist', async () => {
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      await expect(
        service.assignUserToProject({ projectId: 'p1', userIds: ['u1'] })
      ).rejects.toThrow(new NotFoundException('Project with id = p1 not found'));
    });

    it('should associate only users not already linked to the project', async () => {
      const project = {
        id: 'p1',
        userProjects: [{ userId: 'u1' }]
      };

      const users = [
        { id: 'u1' }, // already linked
        { id: 'u2' } // new user
      ];

      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      usersRepository.findUsersByIds = jest.fn().mockResolvedValue(users);

      projectsRepository.associateUserWithProject = jest.fn().mockResolvedValue(undefined);

      const result = await service.assignUserToProject({
        projectId: 'p1',
        userIds: ['u1', 'u2']
      });

      expect(projectsRepository.associateUserWithProject).toHaveBeenCalledWith([
        { projectId: 'p1', userId: 'u2', role: UserProjectRole.ADMIN }
      ]);

      expect(result).toEqual({
        ...project,
        users: [{ id: 'u2' }]
      });
    });

    it('should not call associateUserWithProject if all users are already linked', async () => {
      const project = {
        id: 'p1',
        userProjects: [{ userId: 'u1' }]
      };

      const users = [{ id: 'u1' }];

      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      usersRepository.findUsersByIds = jest.fn().mockResolvedValue(users);
      projectsRepository.associateUserWithProject = jest.fn().mockResolvedValue(undefined);

      const result = await service.assignUserToProject({
        projectId: 'p1',
        userIds: ['u1']
      });

      expect(result).toEqual({
        ...project,
        users: []
      });
    });
  });

  describe('ListProjectUsers', () => {
    it('should throw if project does not exist', async () => {
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      await expect(service.listProjectUsers('p1')).rejects.toThrow(
        new NotFoundException('Project with id = p1 not found')
      );
    });

    it('should return users if project exists', async () => {
      const project = { id: 'p1' };
      const users = [{ id: 'u1' }, { id: 'u2' }];

      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      userProjectsRepository.findByProjectId = jest.fn().mockResolvedValue(users);

      const result = await service.listProjectUsers('p1');

      expect(userProjectsRepository.findByProjectId).toHaveBeenCalledWith('p1');
      expect(result).toEqual(users);
    });

    it('should return empty array if project exists but has no users', async () => {
      const project = { id: 'p1' };

      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      userProjectsRepository.findByProjectId = jest.fn().mockResolvedValue([]);

      const result = await service.listProjectUsers('p1');

      expect(result).toEqual([]);
    });
  });

  describe('UpdateUserProject', () => {
    it('should throw if project does not exist', async () => {
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      await expect(
        service.updateUserProject({
          projectId: 'p1',
          userId: 'u1',
          role: 'ADMIN',
          canGenerateReports: true
        })
      ).rejects.toThrow(new NotFoundException('Project with id = p1 not found'));
    });

    it('should throw if user does not exist', async () => {
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue({ id: 'p1' });
      usersRepository.findUserById = jest.fn().mockResolvedValue(null);

      await expect(
        service.updateUserProject({
          projectId: 'p1',
          userId: 'u1',
          role: 'ADMIN',
          canGenerateReports: true
        })
      ).rejects.toThrow(new NotFoundException('User with id = u1 not found'));
    });

    it('should call userProjectsRepository.update with correct params', async () => {
      const project = { id: 'p1' };
      const user = { id: 'u1', type: 'CUSTOMER', role: 'VIEWER' };

      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      usersRepository.findUserById = jest.fn().mockResolvedValue(user);
      userProjectsRepository.update = jest.fn().mockResolvedValue(undefined);

      await service.updateUserProject({
        projectId: 'p1',
        userId: 'u1',
        role: 'ADMIN',
        canGenerateReports: true
      });

      expect(userProjectsRepository.update).toHaveBeenCalledWith({
        projectId: 'p1',
        userId: 'u1',
        role: 'ADMIN',
        canGenerateReports: true
      });
    });
  });

  describe('ShareProjectById', () => {
    it('should throw if project does not exist', async () => {
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      await expect(
        service.shareProjectById({
          id: 'p1',
          email: 'user@test.com',
          name: 'User',
          projectRole: 'ADMIN',
          message: 'Hi'
        })
      ).rejects.toThrow(new NotFoundException('Project with id = p1 not found'));
    });

    it('should create a new user if not exists', async () => {
      const project = { id: 'p1', idNav: 'nav1', title: 'Test Project' };
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      usersRepository.findUserByEmail = jest.fn().mockResolvedValue(null);
      usersRepository.create = jest
        .fn()
        .mockResolvedValue({ id: 'u1', email: 'user@test.com', name: 'User' });
      userProjectsRepository.findByProjectIdAndUserId = jest.fn().mockResolvedValue(null);
      userProjectsRepository.create = jest.fn().mockResolvedValue(undefined);

      await service.shareProjectById({
        id: 'p1',
        email: 'user@test.com',
        name: 'User',
        projectRole: 'ADMIN',
        message: 'Hello'
      });

      expect(usersRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'User',
          email: 'user@test.com',
          type: UserTypes.CUSTOMER,
          role: 'ADMIN'
        })
      );
      expect(userProjectsRepository.create).toHaveBeenCalledWith([
        { userId: 'u1', projectId: 'p1', role: 'ADMIN' }
      ]);
      expect(client.emit).toHaveBeenCalledWith(
        'projectSharedByUser',
        expect.objectContaining({
          email: 'user@test.com',
          message: 'Hello',
          projectId: 'nav1',
          projectName: 'Test Project'
        })
      );
    });

    it('should update user name if different', async () => {
      const project = { id: 'p1', idNav: 'nav1', title: 'Test Project' };
      const user = { id: 'u1', idNav: 'nav1', email: 'user@test.com', name: 'Old Name' };
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      usersRepository.findUserByEmail = jest.fn().mockResolvedValue(user);
      userProjectsRepository.findByProjectIdAndUserId = jest.fn().mockResolvedValue(null);
      userProjectsRepository.create = jest.fn().mockResolvedValue(undefined);
      usersRepository.update = jest.fn().mockResolvedValue(undefined);

      await service.shareProjectById({
        id: 'p1',
        email: 'user@test.com',
        name: 'New Name',
        projectRole: 'ADMIN',
        message: 'Hi'
      });

      expect(usersRepository.update).toHaveBeenCalledWith('nav1', { name: 'New Name' });
      expect(userProjectsRepository.create).toHaveBeenCalled();
      expect(client.emit).toHaveBeenCalled();
    });

    it('should throw if user is already assigned to project', async () => {
      const project = { id: 'p1', idNav: 'nav1', title: 'Test Project' };
      const user = { id: 'u1', email: 'user@test.com', name: 'User' };
      const userProject = { id: 'up1', userId: 'u1', projectId: 'p1' };

      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      usersRepository.findUserByEmail = jest.fn().mockResolvedValue(user);
      userProjectsRepository.findByProjectIdAndUserId = jest.fn().mockResolvedValue(userProject);

      await expect(
        service.shareProjectById({
          id: 'p1',
          email: 'user@test.com',
          name: 'User',
          projectRole: 'ADMIN',
          message: 'Hi'
        })
      ).rejects.toThrow(
        new ConflictException('User with email user@test.com is already assigned to this project.')
      );
    });
  });

  describe('DeleteUserProject', () => {
    it('should throw if user does not exist', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue(null);

      await expect(service.deleteUserProject({ userId: 'u1', projectId: 'p1' })).rejects.toThrow(
        new NotFoundException('User with id = u1 not found')
      );
    });

    it('should throw if project does not exist', async () => {
      const user = { id: 'u1' };
      usersRepository.findUserById = jest.fn().mockResolvedValue(user);
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      await expect(service.deleteUserProject({ userId: 'u1', projectId: 'p1' })).rejects.toThrow(
        new NotFoundException('Project with id = p1 not found')
      );
    });

    it('should call deleteByProjectIdAndUserId if user and project exist', async () => {
      const user = { id: 'u1' };
      const project = { id: 'p1' };

      usersRepository.findUserById = jest.fn().mockResolvedValue(user);
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      userProjectsRepository.deleteByProjectIdAndUserId = jest.fn().mockResolvedValue(undefined);

      await service.deleteUserProject({ userId: 'u1', projectId: 'p1' });

      expect(userProjectsRepository.deleteByProjectIdAndUserId).toHaveBeenCalledWith('p1', 'u1');
    });
  });

  describe('ListProjectReports', () => {
    it('should return project and reports when project exists', async () => {
      const project = { id: '1', title: 'Test Project' };
      const reports = [
        { id: 'r1', name: 'Report 1' },
        { id: 'r2', name: 'Report 2' }
      ];

      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(project);
      reportsRepository.findByProjectId = jest.fn().mockResolvedValue(reports);

      const result = await service.listProjectReports('1');

      expect(result).toEqual({ project, reports });
      expect(projectsRepository.findByIdNav).toHaveBeenCalledWith('1');
      expect(reportsRepository.findByProjectId).toHaveBeenCalledWith('1');
    });

    it('should throw NotFoundException when project does not exist', async () => {
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      await expect(service.listProjectReports('nonexistent')).rejects.toThrow(NotFoundException);
      expect(projectsRepository.findByIdNav).toHaveBeenCalledWith('nonexistent');
    });
  });
});
