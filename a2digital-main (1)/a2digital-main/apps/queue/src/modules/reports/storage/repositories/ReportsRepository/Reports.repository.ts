import { Inject, Injectable } from '@nestjs/common';

import * as dayjs from 'dayjs';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { type Report, ReportStatus } from '../../../entities/Report.entity';
import type { IUpdateReportDTO } from '../../dtos/IUpdateReport.dto';
import type { IReportsRepository } from './IReports.repository';

@Injectable()
export class ReportsRepository implements IReportsRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prismaService: PrismaService
  ) {}

  public async findReportsToRun(currentDate: Date): Promise<Report[]> {
    const tenMinutesAgo = dayjs(currentDate).subtract(10, 'minutes').toDate();

    return this.prismaService.report.findMany({
      where: {
        status: ReportStatus.PENDING,
        scheduling: {
          path: ['NEXT_RUN_DATE'],
          lte: currentDate.toISOString(),
          gte: tenMinutesAgo.toISOString()
        }
      }
    }) as unknown as Report[];
  }

  public async findById(id: number): Promise<Report | null> {
    return this.prismaService.report.findUnique({
      where: { id },
      include: { reportProjects: { include: { project: true } } }
    }) as unknown as Report;
  }

  public async update(updateReportDTO: IUpdateReportDTO): Promise<void> {
    await this.prismaService.report.update({
      where: { id: updateReportDTO.id },
      data: updateReportDTO
    });
  }

  public async findStuckReports(currentDate: Date): Promise<Report[]> {
    const tenMinutesAgo = dayjs(currentDate).subtract(10, 'minutes').toDate();
    const thirtyMinutesAgo = dayjs(currentDate).subtract(30, 'minutes').toDate();

    return this.prismaService.report.findMany({
      where: {
        status: {
          in: [ReportStatus.PENDING, ReportStatus.PROCESSING]
        },
        scheduling: {
          path: ['NEXT_RUN_DATE'],
          lte: tenMinutesAgo.toISOString()
        },
        updatedAt: {
          lte: thirtyMinutesAgo.toISOString()
        }
      }
    }) as unknown as Report[];
  }

  public async findAllEndStartDate() {
    return this.prismaService.report.findMany({
      where: {
        scheduling: {
          not: null,
          path: ['END_DATE']
        },
        status: {
          in: [ReportStatus.PENDING, ReportStatus.PROCESSING]
        }
      }
    }) as unknown as Report[];
  }
}
