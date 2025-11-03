import type { ICreateReportProjectsDTO } from '../../dtos/ICreateReportProjects.dto';

export const IReportProjectsRepositoryToken = Symbol('IReportProjectsRepository');

export interface IReportProjectsRepository {
  create(params: ICreateReportProjectsDTO[]): Promise<void>;
}
