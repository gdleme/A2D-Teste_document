import { Inject, Injectable } from '@nestjs/common';
import type { User } from 'database';
import type { Report } from 'src/modules/reports/entities/Report.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateReportDTO } from '../../dtos/ICreateReport.dto';
import type { IUpdateReportDTO } from '../../dtos/IUpdateReport.dto';
import type { IReportsRepository } from './IReports.repository';

@Injectable()
export class ReportsRepository implements IReportsRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async create(data: ICreateReportDTO): Promise<Report> {
    return this.prisma.report.create({ data });
  }

  public async findByProjectId(projectId: number): Promise<Report[]> {
    return this.prisma.report.findMany({
      where: { reportProjects: { some: { projectId } } },
      include: { createdByUser: { select: { name: true, idNav: true } } }
    });
  }

  public async findByCreatedBy(createdBy: number): Promise<Report[]> {
    return this.prisma.report.findMany({
      where: { createdBy },
      include: { createdByUser: { select: { name: true } } }
    });
  }

  public async findById(id: string | number): Promise<Report | null> {
    const where = typeof id === 'number' ? { id } : { idNav: id };

    return this.prisma.report.findFirst({ where });
  }

  public async update(params: IUpdateReportDTO): Promise<void> {
    await this.prisma.report.update({ where: { id: params.id }, data: params });
  }
}
