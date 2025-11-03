import type { Report } from 'src/modules/reports/entities/Report.entity';
import type { ICreateReportDTO } from '../../dtos/ICreateReport.dto';
import type { IUpdateReportDTO } from '../../dtos/IUpdateReport.dto';

export const IReportsRepositoryToken = Symbol('IReportsRepository');

export interface IReportsRepository {
  findByCreatedBy(id: number): Promise<Report[]>;
  findByProjectId(id: number): Promise<Report[]>;
  create(params: ICreateReportDTO): Promise<Report>;
  findById(id: string | number): Promise<Report | null>;
  update(params: IUpdateReportDTO): Promise<void>;
}
