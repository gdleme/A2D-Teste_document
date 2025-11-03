import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateReportProjectsDTO } from '../../dtos/ICreateReportProjects.dto';
import type { IReportProjectsRepository } from './IReportProjects.repository';

@Injectable()
export class ReportProjectsRepository implements IReportProjectsRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  public async create(data: ICreateReportProjectsDTO[]): Promise<void> {
    await this.prisma.reportProject.createMany({ data });
  }
}
