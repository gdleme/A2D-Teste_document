import type { IShowCompanyDepartmentDTO } from '../dtos';
import type { CompanyDepartment } from '../entities/CompanyDepartment.entity';

export class CompanyDepartmentFormatter {
  public handle(companyDepartment: CompanyDepartment): IShowCompanyDepartmentDTO {
    return {
      id: companyDepartment.idNav,
      title: companyDepartment.title,
      description: companyDepartment.description,
      company: {
        id: companyDepartment.company.idNav,
        name: companyDepartment.company.name
      },
      users:
        companyDepartment.userDepartments?.map((userDepartment) => ({
          id: userDepartment.user.idNav,
          name: userDepartment.user.name
        })) ?? [],
      created_at: companyDepartment.createdAt,
      updated_at: companyDepartment.updatedAt
    };
  }

  public handleList(companyDepartments: CompanyDepartment[]): IShowCompanyDepartmentDTO[] {
    return companyDepartments.map((data) => ({
      id: data.idNav,
      title: data.title,
      created_at: data.createdAt,
      updated_at: data.updatedAt
    }));
  }
}
