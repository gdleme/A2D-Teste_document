import type { Project, Report, ReportProject as ReportProjectModel } from 'database';

export interface ReportProject extends ReportProjectModel {
  report?: Partial<Report>;
  project?: Partial<Project>;
}
