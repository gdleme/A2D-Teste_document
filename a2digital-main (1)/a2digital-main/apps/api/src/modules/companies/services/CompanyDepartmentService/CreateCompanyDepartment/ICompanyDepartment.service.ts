import type { CompanyDepartment } from '../../../entities/CompanyDepartment.entity';

export const ICreateCompanyDepartmentServiceToken = Symbol('ICreateCompanyDepartmentService');

export interface ICreateCompanyDepartmentService {
  execute(
    params: ICreateCompanyDepartmentService.Params
  ): Promise<ICreateCompanyDepartmentService.Result>;
}

export namespace ICreateCompanyDepartmentService {
  export type Params = {
    userId: string;
    titles: string[];
    userIds: string[];
    companyId?: string;
  };

  export type Result = CompanyDepartment[];
}
