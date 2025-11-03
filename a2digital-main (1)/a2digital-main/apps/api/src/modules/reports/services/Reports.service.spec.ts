import { NotFoundException } from '@nestjs/common';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import { ProjectRepository } from 'src/modules/projects/repositories/implementations/ProjectRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { UsersRepository } from 'src/modules/users/repositories/UsersRepository/implementations/Users.repository';
import {
  type IReportProjectsRepository,
  ReportProjectsRepository
} from '../storage/repositories/ReportProjectsRepository';
import type { IReportsRepository } from '../storage/repositories/ReportsRepository/IReports.repository';
import { ReportsRepository } from '../storage/repositories/ReportsRepository/Reports.repository';
import type { IReportsService } from './IReports.service';
import { ReportsService } from './Reports.service';

describe('ReportsService', () => {
  let reportsService: IReportsService;
  let projectsRepository: IProjectRepository;
  let usersRepository: IUsersRepository;
  let reportsRepository: IReportsRepository;
  let reportProjectsRepository: IReportProjectsRepository;

  beforeEach(() => {
    projectsRepository = new ProjectRepository(undefined);
    usersRepository = new UsersRepository(undefined);
    reportsRepository = new ReportsRepository(undefined);
    reportProjectsRepository = new ReportProjectsRepository(undefined);

    reportsService = new ReportsService(
      projectsRepository,
      usersRepository,
      reportsRepository,
      reportProjectsRepository
    );
  });

  describe('Create', () => {
    it('should throw NotFoundException if user is not found', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue(null);

      await expect(
        reportsService.create({
          emails: [],
          filters: { projectIds: [] },
          message: 'test',
          scheduling: { RECURRING: 'DAILY' },
          userId: '123'
        })
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException if a project is not found', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'user-1' });
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue(null);

      await expect(
        reportsService.create({
          emails: [],
          filters: { projectIds: ['proj-1'] },
          message: 'test',
          scheduling: { RECURRING: 'DAILY' },
          userId: 'user-1'
        })
      ).rejects.toThrow(NotFoundException);
    });

    it('should create a report and link it to projects', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'user-1' });
      projectsRepository.findByIdNav = jest.fn().mockResolvedValue({ id: 'proj-1' });
      reportsRepository.create = jest.fn().mockResolvedValue({ id: 'report-1' });
      reportProjectsRepository.create = jest
        .fn()
        .mockResolvedValue([{ reportId: 'report-1', projectId: 'proj-1' }]);

      const result = await reportsService.create({
        emails: ['test@mail.com'],
        filters: { projectIds: ['proj-1'] },
        message: 'test message',
        scheduling: { RECURRING: 'DAILY' },
        userId: 'user-1'
      });

      expect(reportsRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          emails: ['test@mail.com'],
          message: 'test message',
          status: 'PENDING',
          createdBy: 'user-1'
        })
      );
      expect(result).toEqual([{ reportId: 'report-1', projectId: 'proj-1' }]);
    });
  });

  describe('Delete', () => {
    it('should throw NotFoundException if user not found', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue(null);

      await expect(reportsService.delete('report-1', 'user-1')).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException if report not found', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'user-1' });
      reportsRepository.findById = jest.fn().mockResolvedValue(null);

      await expect(reportsService.delete('report-1', 'user-1')).rejects.toThrow(NotFoundException);
    });

    it('should update report status to DELETED', async () => {
      usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'user-1' });
      reportsRepository.findById = jest.fn().mockResolvedValue({ id: 'report-1' });
      reportsRepository.update = jest.fn().mockResolvedValue(undefined);

      await reportsService.delete('report-1', 'user-1');

      expect(reportsRepository.update).toHaveBeenCalledWith({
        id: 'report-1',
        status: 'DELETED',
        editedBy: 'user-1'
      });
    });
  });

  describe('calculateNextRunDate', () => {
    it('should calculate next daily run date skipping weekends', () => {
      const now = new Date('2025-09-03T07:00:00Z'); // Wednesday
      const result = (reportsService as any).calculateNextRunDate(
        { RECURRING: 'DAILY', HOUR: '08:00' },
        now
      );
      expect(result.getHours()).toBe(8);
      expect(result.getDay()).not.toBe(0);
      expect(result.getDay()).not.toBe(6);
    });

    it('should calculate next weekly run date based on weekdays', () => {
      const now = new Date('2025-09-03T07:00:00Z'); // Wednesday
      const result = (reportsService as any).calculateNextRunDate(
        {
          RECURRING: 'WEEKLY',
          WEEKDAYS: ['FRIDAY'],
          HOUR: '09:00'
        },
        now
      );
      expect(result.getDay()).toBe(5); // Friday
    });

    it('should calculate next monthly run date based on day of month', () => {
      const now = new Date('2025-09-03T07:00:00Z');
      const result = (reportsService as any).calculateNextRunDate(
        {
          RECURRING: 'MONTHLY',
          DAY_OF_MONTH: 15,
          HOUR: '10:00'
        },
        now
      );
      expect(result.getDate()).toBe(15);
    });

    it('should calculate next yearly run date based on start date', () => {
      const now = new Date('2025-09-03T07:00:00Z');
      const result = (reportsService as any).calculateNextRunDate(
        {
          RECURRING: 'YEARLY',
          START_DATE: '2024-09-01T08:00:00Z'
        },
        now
      );
      expect(result.getFullYear()).toBeGreaterThanOrEqual(2025);
    });
  });
});
