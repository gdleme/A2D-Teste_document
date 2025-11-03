import type { IAddUsersToDepartment, ICreateUserDepartmentDTO } from 'src/modules/users/dto';

import type { UserDepartment } from '../../entities/UserDepartment.entity';

export interface IUserDepartmentsRepository {
  create(data: ICreateUserDepartmentDTO): Promise<UserDepartment>;
  findByIdNav(IdNav: string): Promise<UserDepartment | null>;
  findByUserId(userId: number): Promise<UserDepartment[]>;
  delete(id: number): Promise<void>;
  addUsersToDepartment(newUserDepartments: IAddUsersToDepartment[]): Promise<void>;
  removeUsersFromDepartment(companyDepartmentId: number, userIdsToRemove: number[]): Promise<void>;
}
