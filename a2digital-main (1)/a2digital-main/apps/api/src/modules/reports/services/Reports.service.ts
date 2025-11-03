import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  addDays,
  addHours,
  addMonths,
  addYears,
  getDay,
  getMonth,
  isAfter,
  isBefore,
  isEqual,
  set
} from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';

import {
  type IReportProjectsRepository,
  IReportProjectsRepositoryToken
} from '../storage/repositories/ReportProjectsRepository';
import {
  type IReportsRepository,
  IReportsRepositoryToken
} from '../storage/repositories/ReportsRepository/IReports.repository';
import type { IReportsService } from './IReports.service';

@Injectable()
export class ReportsService implements IReportsService {
  constructor(
    @Inject('IProjectRepository')
    private readonly projectsRepository: IProjectRepository,

    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,

    @Inject(IReportsRepositoryToken)
    private readonly reportsRepository: IReportsRepository,

    @Inject(IReportProjectsRepositoryToken)
    private readonly reportProjectsRepository: IReportProjectsRepository
  ) {}

  public async create(params: IReportsService.CreateParams): Promise<IReportsService.Result> {
    const projectIds = [];
    const { emails, filters, message, scheduling, userId } = params;
    const user = await this.usersRepository.findUserById(userId);

    if (!user) throw new NotFoundException(`User with id = ${userId} not found`);

    for await (const projectId of filters.projectIds || []) {
      const project = await this.projectsRepository.findByIdNav(projectId);

      if (!project) throw new NotFoundException(`Project with id = ${projectId} not found`);

      projectIds.push(project.id);
    }

    const nextRun = this.calculateNextRunDate(scheduling);

    const report = await this.reportsRepository.create({
      emails,
      filters,
      message,
      createdBy: user.id,
      status: 'PENDING',
      scheduling: { ...scheduling, NEXT_RUN_DATE: nextRun.toISOString() }
    });

    return this.reportProjectsRepository.create(
      projectIds.map((projectId) => ({ reportId: report.id, projectId }))
    );
  }

  public async delete(id: string, userId: string): Promise<void> {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) throw new NotFoundException(`User with id = ${userId} not found`);

    const report = await this.reportsRepository.findById(id);

    if (!report) throw new NotFoundException(`Report with id = ${id} not found`);

    return this.reportsRepository.update({ id: report.id, status: 'DELETED', editedBy: user.id });
  }

  private calculateNextRunDate(scheduling: Record<string, any>, now = new Date()) {
    const timeZone = process.env.TZ ?? 'America/Sao_Paulo';
    const WEEKDAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

    // 🔹 Converte `now` para o fuso desejado
    const zonedNow = toZonedTime(now, timeZone);

    const [hour, minute] = (scheduling.HOUR ?? '08:00').split(':').map(Number);
    const baseDate = set(zonedNow, { hours: hour, minutes: minute, seconds: 0, milliseconds: 0 });

    switch (scheduling.RECURRING) {
      case 'DAILY': {
        let candidate = isAfter(baseDate, zonedNow) ? baseDate : addDays(baseDate, 1);
        while (getDay(candidate) === 0 || getDay(candidate) === 6) {
          candidate = addDays(candidate, 1);
        }
        return fromZonedTime(candidate, timeZone);
      }

      case 'WEEKLY': {
        const weekdays = scheduling.WEEKDAYS ?? [];
        const weekdaysNumber = weekdays.map((day) => WEEKDAYS.indexOf(day));
        const sorted = weekdaysNumber.sort((a, b) => a - b);

        if (
          weekdaysNumber.includes(getDay(zonedNow)) &&
          (isBefore(zonedNow, baseDate) || isEqual(zonedNow, baseDate)) &&
          isAfter(baseDate, zonedNow)
        ) {
          return fromZonedTime(baseDate, timeZone);
        }

        for (const weekday of sorted) {
          const diff = (7 + weekday - getDay(baseDate)) % 7;
          const candidate = addDays(baseDate, diff);
          if (isAfter(candidate, zonedNow)) {
            return fromZonedTime(candidate, timeZone);
          }
        }

        const diff = (7 + sorted[0] - getDay(baseDate)) % 7;
        let nextWeekCandidate = addDays(baseDate, diff + 7);
        if (!isAfter(nextWeekCandidate, zonedNow)) {
          nextWeekCandidate = addDays(nextWeekCandidate, 7);
        }
        return fromZonedTime(nextWeekCandidate, timeZone);
      }

      case 'MONTHLY': {
        const day = scheduling.DAY_OF_MONTH ?? 1;
        const interval = scheduling.MONTH_INTERVAL ?? 1;
        const startDate = scheduling.START_DATE
          ? toZonedTime(new Date(scheduling.START_DATE), timeZone)
          : zonedNow;

        let candidate = set(zonedNow, {
          date: day,
          hours: hour,
          minutes: minute,
          seconds: 0,
          milliseconds: 0
        });

        while (
          !isAfter(candidate, zonedNow) ||
          (getMonth(candidate) - getMonth(startDate)) % interval !== 0
        ) {
          candidate = addMonths(candidate, 1);
          candidate = set(candidate, { date: day });
        }

        return fromZonedTime(candidate, timeZone);
      }

      case 'YEARLY': {
        const startDate = scheduling.START_DATE
          ? toZonedTime(new Date(scheduling.START_DATE), timeZone)
          : zonedNow;
        let candidate = set(startDate, {
          year: zonedNow.getFullYear(),
          hours: hour,
          minutes: minute
        });

        if (!isAfter(candidate, zonedNow)) {
          candidate = addYears(candidate, 1);
        }

        return fromZonedTime(candidate, timeZone);
      }

      default:
        return null;
    }
  }
}
