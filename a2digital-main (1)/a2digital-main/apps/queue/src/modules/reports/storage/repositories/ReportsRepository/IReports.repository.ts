import type { Report } from '../../../entities/Report.entity';
import type { IUpdateReportDTO } from '../../dtos/IUpdateReport.dto';

export const IReportsRepositoryToken = Symbol('IReportsRepository');

export interface IReportsRepository {
  findById(id: number): Promise<Report | null>;

  findAllEndStartDate(): Promise<Report[]>;

  findStuckReports(currentDate: Date): Promise<Report[]>;

  findReportsToRun(currentDate: Date): Promise<Report[]>;

  update(updateReportDTO: IUpdateReportDTO): Promise<void>;
}
