import type { IShowCompanyDepartmentDTO } from '../dtos';
import type { CompanyDepartment } from '../entities/CompanyDepartment.entity';

export class CompanyDepartmentsFormatter {
  public handle(data: CompanyDepartment[]): Omit<IShowCompanyDepartmentDTO, 'company'>[] {
    return data.map((item) => ({
      id: item.idNav,
      title: item.title,
      description: item.description,
      users:
        item.userDepartments?.map((userDepartment) => ({
          id: userDepartment.user.idNav,
          name: userDepartment.user.name
        })) ?? [],
      created_at: item.createdAt,
      updated_at: item.updatedAt
    }));
  }
}
