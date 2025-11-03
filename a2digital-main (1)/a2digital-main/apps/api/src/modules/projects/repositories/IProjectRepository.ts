import type { Roles, User, UserTypes } from 'database';
import type { IFindProjectByIdResponse } from '../dtos/FindProjectById.dto';
import type { ICreateProjectDTO } from '../dtos/ICreateProjectDTO';
import type { ICreateUserProjectDTO } from '../dtos/ICreateUserProject.dto';
import type { IFindAllProjectWithLogsDTO } from '../dtos/IFindAllProjectWithLogsDTO';
import type { IFindAllProjectsDTO } from '../dtos/IIFindAllProjects.dto';
import type { TotalOrdersAndTasksByCurrentAndPreviousMonthResponseDTO } from '../dtos/ITotalOrdersAndTasksByCurrentAndPreviousMonthResponse.dto';
import type { IUpdateProjectDTO } from '../dtos/IUpdateProject.dto';
import type { IListProjectResponse, ListProjectByIdFilters } from '../dtos/ListProjectFilters.dto';
import type { Project } from '../entities/Project';

export interface IProjectRepository {
  create(data: ICreateProjectDTO): Promise<Project>;
  createMany(data: ICreateProjectDTO[]): Promise<void>;
  findByExternalId(externalId: string): Promise<Project | null>;
  findByIdAndUserId(
    projectId: string,
    user?: Partial<User>
  ): Promise<IFindProjectByIdResponse | null>;
  listAllProjectsExternalId(ids: string[]): Promise<Project[]>;
  findAll(filters: IFindAllProjectsDTO, select?: Record<string, any>): Promise<Partial<Project>[]>;
  findAllWithComercialTicketNumber(): Promise<Project[]>;
  findAllWithFilters(filters: ListProjectByIdFilters): Promise<any>;
  findByIdNav(idNav: string): Promise<Project | null>;
  findById(id: number): Promise<Project | null>;
  findByCompanyId(companyId: number): Promise<Project[]>;
  update(projectId: string, data: IUpdateProjectDTO): Promise<Project>;
  associateUserWithProject(data: ICreateUserProjectDTO[]): Promise<void>;
  findManyByIds(projectIdNavs: string[]): Promise<Project[]>;
  findAllBySearch(data: { title: string; user: User }): Promise<IListProjectResponse[]>;
  findByCompanyIdCount(companyId: number): Promise<number>;
  getTopCompaniesAndOrders(): Promise<object>;
  getCountProjectsByIntegrationCompany(status: boolean): Promise<number>;
  findAllProjectWithLogs(
    data: IFindAllProjectWithLogsDTO
  ): Promise<{ projects: Project[]; count: number }>;
  getTotalOrdersAndTasksByCurrentAndPreviousMonth(): Promise<TotalOrdersAndTasksByCurrentAndPreviousMonthResponseDTO | null>;

  findByIdNavWithCompany(idNav: string): Promise<Project | null>;
}
