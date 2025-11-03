import type { Log, UserTypes } from 'database';
import {
  type CompanyLogCountsResponseDTO,
  type CompanyLoginEventCountResponseDTO,
  type CompanyTopDayByAccessCountResponseDTO,
  type CompanyTopDayByOrderCountResponseDTO,
  type CompanyTopMonthByAccessCountResponseDTO,
  type CompanyTopMonthByOrderCountResponseDTO,
  type FindByIdCompanyLoginEventDTO,
  type FindByIdCompanyLoginEventResponseDTO,
  type FindByIdCompanyProjectViewEventDTO,
  type FindByIdCompanyProjectViewEventResponseDTO,
  FindByProjectIdWithEventCountResponseDTO,
  type FindLogsByUserIdByFiltersDTO,
  type GetCompanyLogCountsByPeriodDTO,
  type GetLogCountsByPeriodDTO,
  type GetProjectLogCountsByPeriodDTO,
  type GetUserAccessDataByProjectIdDTO,
  type GetUserAccessDataByProjectIdResponseDTO,
  type LogCountsResponseDTO,
  type LoginEventCountResponseDTO,
  type ProjectDayMonthByProjectViewCountResponseDTO,
  type ProjectLogCountsResponseDTO,
  type ProjectTopMonthByProjectViewCountResponseDTO,
  type ProjectTopMonthByProjectViewResponseDTO,
  type ProjectViewEventCountResponseDTO,
  type TopCompanyByLoginEventCountResponseDTO,
  type TopDayByAccessCountResponseDTO,
  type TopDayByOrderCountResponseDTO,
  type TopMonthByAccessCountResponseDTO,
  type TopMonthByOrderCountResponseDTO,
  type TopUserByLoginCountForMonthResponseDTO
} from '../../dtos/ReportsAccess.dto';

export interface ILogsRepository {
  getLoginEventCount(): Promise<LoginEventCountResponseDTO | null>;

  getTopCompanyByLoginEventCount(): Promise<TopCompanyByLoginEventCountResponseDTO | null>;
  getTopDayByAccessCount(userId?: number): Promise<TopDayByAccessCountResponseDTO | null>;
  getCompanyTopDayByAccessCount(
    companyId?: number
  ): Promise<CompanyTopDayByAccessCountResponseDTO | null>;

  getTopMonthByAccessCount(userId?: number): Promise<TopMonthByAccessCountResponseDTO | null>;
  getCompanyTopMonthByAccessCount(
    companyId?: number
  ): Promise<CompanyTopMonthByAccessCountResponseDTO | null>;

  getTopMonthByOrderCount(userId?: number): Promise<TopMonthByOrderCountResponseDTO | null>;
  getCompanyTopMonthByOrderCount(
    companyId?: number
  ): Promise<CompanyTopMonthByOrderCountResponseDTO | null>;
  getProjectTopMonthByProjectViewCount(
    projectId?: number
  ): Promise<ProjectTopMonthByProjectViewCountResponseDTO | null>;

  getTopDayByOrderCount(userId?: number): Promise<TopDayByOrderCountResponseDTO | null>;
  getCompanyTopDayByOrderCount(
    companyId?: number
  ): Promise<CompanyTopDayByOrderCountResponseDTO | null>;
  getProjectTopDayByProjectViewCount(
    projectId?: number
  ): Promise<ProjectDayMonthByProjectViewCountResponseDTO | null>;

  getLogCountsByPeriod(data: GetLogCountsByPeriodDTO): Promise<LogCountsResponseDTO[]>;
  getCompanyLogCountsByPeriod(
    data: GetCompanyLogCountsByPeriodDTO
  ): Promise<CompanyLogCountsResponseDTO[]>;
  getProjectLogCountsByPeriod(
    data: GetProjectLogCountsByPeriodDTO
  ): Promise<ProjectLogCountsResponseDTO[]>;

  getTopUserByLoginCountForMonth(
    type: UserTypes
  ): Promise<TopUserByLoginCountForMonthResponseDTO | null>;
  findLogsByUserIdByFilters(userId: number, filters: FindLogsByUserIdByFiltersDTO): Promise<Log[]>;

  getProjectViewEventCount(): Promise<ProjectViewEventCountResponseDTO | null>;
  getCompanyLoginEventCount(): Promise<CompanyLoginEventCountResponseDTO | null>;

  getProjectTopMonthByProjectView(): Promise<ProjectTopMonthByProjectViewResponseDTO | null>;

  findByCompanyIdCount(companyId: number): Promise<number>;

  findByCompanyIdMostAccessedProject(companyId: number): Promise<Log | null>;

  findByIdCompanyProjectViewEvent(
    data: FindByIdCompanyProjectViewEventDTO
  ): Promise<FindByIdCompanyProjectViewEventResponseDTO[]>;

  findByIdCompanyLoginEvent(
    data: FindByIdCompanyLoginEventDTO
  ): Promise<FindByIdCompanyLoginEventResponseDTO[]>;

  findByProjectIdProjectViewEventCount(projectId: number): Promise<number>;

  findByProjectIdMostProjectView(projectId: number): Promise<string | null>;

  getUserAccessDataByProjectId(
    data: GetUserAccessDataByProjectIdDTO
  ): Promise<GetUserAccessDataByProjectIdResponseDTO[]>;
}
