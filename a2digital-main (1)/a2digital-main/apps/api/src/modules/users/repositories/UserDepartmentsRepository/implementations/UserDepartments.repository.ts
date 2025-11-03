import { Inject, Injectable } from '@nestjs/common';
import type { IAddUsersToDepartment, ICreateUserDepartmentDTO } from 'src/modules/users/dto';
import type { UserDepartment } from 'src/modules/users/entities/UserDepartment.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { IUserDepartmentsRepository } from '../IUserDepartments.repository';

@Injectable()
export class UserDepartmentsRepository implements IUserDepartmentsRepository {
  constructor(@Inject(PrismaService) private prismaService: PrismaService) {}

  async create(data: ICreateUserDepartmentDTO): Promise<UserDepartment> {
    return this.prismaService.userDepartment.create({
      data: {
        userId: data.userId,
        companyDepartmentId: data.companyDepartmentId
      }
    });
  }

  async findByIdNav(idNav: string): Promise<UserDepartment | null> {
    return this.prismaService.userDepartment.findUnique({
      where: {
        idNav
      }
    });
  }

  async findByUserId(userId: number): Promise<UserDepartment[]> {
    return this.prismaService.userDepartment.findMany({
      where: {
        userId
      },
      include: {
        companyDepartment: true
      }
    });
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.userDepartment.delete({ where: { id } });
  }

  public async removeUsersFromDepartment(
    companyDepartmentId: number,
    userIdsToRemove: number[]
  ): Promise<void> {
    await this.prismaService.userDepartment.deleteMany({
      where: {
        companyDepartmentId,
        userId: { in: userIdsToRemove }
      }
    });
  }

  public async addUsersToDepartment(newUserDepartments: IAddUsersToDepartment[]): Promise<void> {
    await this.prismaService.userDepartment.createMany({
      data: newUserDepartments.map((item) => ({
        userId: item.userId,
        companyDepartmentId: item.companyDepartmentId
      })),
      skipDuplicates: true
    });
  }
}
