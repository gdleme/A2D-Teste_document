import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';

export const IUpdateCompanyDepartmentServiceToken = Symbol('IUpdateCompanyDepartmentService');

export interface IUpdateCompanyDepartmentService {
  execute(
    params: IUpdateCompanyDepartmentService.Params
  ): Promise<IUpdateCompanyDepartmentService.Result>;
}

export namespace IUpdateCompanyDepartmentService {
  export type Params = {
    id: string;
    title: string;
    userIds: string[];
    description?: string;
  };

  export type Result = CompanyDepartment;
}
