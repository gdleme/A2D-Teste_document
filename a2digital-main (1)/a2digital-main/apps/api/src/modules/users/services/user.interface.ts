import type { Roles, UserProjectRole, UserTypes } from 'database';
import type { Report } from 'src/modules/reports/entities/Report.entity';
import type { UserRequestDTO } from 'src/shared/dtos/userRequest.dto';
import type { IBulkCreateUserDTO } from '../dto/IBulkCreateUser.dto';
import type { User } from '../entities/User.entity';

export const IUserServiceToken = Symbol('IUserService');

export interface IUserService {
  create(params: IUserService.CreateParams): Promise<void>;
  generateBulkCreationCsv(type: UserTypes): Promise<Buffer>;

  bulkCreation(file: Express.Multer.File, userRequest: UserRequestDTO): Promise<IBulkCreateUserDTO>;

  findById(id: string, preload?: string[]): Promise<IUserService.Result>;
  findAll(params: IUserService.FindAllParams): Promise<IUserService.Result[]>;

  update(params: IUserService.UpdateParams): Promise<void>;

  delete(id: string): Promise<void>;

  listReportsByUserId(userId: string): Promise<Report[]>;
}

export namespace IUserService {
  export type CreateParams = {
    name: string;
    role: Roles;
    email: string;
    companyId: string;
    projectIds?: string[];
    shareGovernance?: boolean;
    projectRole?: UserProjectRole;
  };

  export type Result = User;

  export type FindAllParams = {
    per: string;
    page: string;
    name?: string;
    userId: string;
    include?: string;
    userType: UserTypes;
  };

  export type UpdateParams = {
    id: string;
    role: Roles;
    name: string;
    email: string;
    companyId?: string;
    projects?: { projectId: string; projectRole: UserProjectRole }[];
  };
}
