import { randomUUID } from 'node:crypto';
import type { IAddUsersToDepartment, ICreateUserDepartmentDTO } from 'src/modules/users/dto';
import type { UserDepartment } from 'src/modules/users/entities/UserDepartment.entity';

import type { IUserDepartmentsRepository } from '../IUserDepartments.repository';

export class FakeUserDepartmentsRepository implements IUserDepartmentsRepository {
  public userDepartments: UserDepartment[] = [];

  async create(data: ICreateUserDepartmentDTO): Promise<UserDepartment> {
    const userDepartment: UserDepartment = {
      id: this.userDepartments.length + 1,
      idNav: randomUUID(),
      userId: data.userId,
      companyDepartmentId: data.companyDepartmentId,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.userDepartments.push(userDepartment);

    return userDepartment;
  }

  async findByIdNav(idNav: string) {
    return this.userDepartments.find((userDepartment) => userDepartment.idNav === idNav) || null;
  }

  async findByUserId(userId: number): Promise<UserDepartment[]> {
    return this.userDepartments.filter((userDepartment) => userDepartment.userId === userId);
  }

  async delete(id: number): Promise<void> {
    this.userDepartments = this.userDepartments.filter(
      (userDepartment) => userDepartment.id !== id
    );
  }

  public async removeUsersFromDepartment(
    companyDepartmentId: number,
    userIdsToRemove: number[]
  ): Promise<void> {
    throw new Error('Method not implemented.');
  }

  public async addUsersToDepartment(newUserDepartments: IAddUsersToDepartment[]): Promise<void> {
    throw new Error('Method not implemented.');
  }
}
