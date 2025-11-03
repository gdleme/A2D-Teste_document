import type { Company, User, UserProjectRole } from 'database';
import type { Report } from 'src/modules/reports/entities/Report.entity';
import type { ICreateUserProjectRequestDTO, IFindProjectByIdResponse } from '../dtos';
import type { ICreateProjectDepartmentDTO } from '../dtos/ICreateProjectDepartment.dto';
import type { Project } from '../entities/Project';
import type { UserProject } from '../entities/UserProject';

export const IProjectServiceToken = Symbol('IProjectService');

export interface IProjectService {
  listAll(params: IProjectService.ListAllParams): Promise<Partial<Project>[]>;

  findById(params: IProjectService.FindProjectByIdParams): Promise<IFindProjectByIdResponse>;

  listProjectUsers(id: string): Promise<IProjectService.ListProjectUsersResult>;

  updateUserProject(params: IProjectService.UpdateUserProject): Promise<void>;

  shareProjectById(params: IProjectService.ShareProjectByIdParams): Promise<void>;

  deleteUserProject(params: IProjectService.DeleteUserProjectParams): Promise<void>;

  assignUserToProject(data: ICreateUserProjectRequestDTO): Promise<any>;

  assignDepartmentToProject(data: ICreateProjectDepartmentDTO): Promise<any>;

  listProjectReports(id: string): Promise<{ project: Project; reports: Report[] }>;

  getProjectDashboard(params: IProjectService.GetProjectDashboardParams): Promise<any>;
}

export namespace IProjectService {
  export type ListAllWithCompanyParams = {
    per: number;
    page: number;
    user: Partial<User>;
  };

  export type ListAllParams = {
    per: number;
    page: number;
    companyId?: string;
    user: Partial<User>;
    projectIds?: string[];
  };

  export type Results = {
    companies: Partial<Company>[];
    projects: Project[];
  };

  export type ListProjectUsersResult = UserProject[];

  export type UpdateUserProject = {
    userId: string;
    projectId: string;
    role: UserProjectRole;
    canGenerateReports: boolean;
  };

  export type ShareProjectByIdParams = {
    id: string;
    name: string;
    email: string;
    message: string;
    projectRole: UserProjectRole;
  };

  export type DeleteUserProjectParams = {
    userId: string;
    projectId: string;
  };

  export type FindProjectByIdParams = {
    user: Partial<User>;
    projectId: string;
  };

  export type GetProjectDashboardParams = {
    endAt?: Date;
    startAt?: Date;
    projectId: string;
    serviceUF?: string;
  };
}
