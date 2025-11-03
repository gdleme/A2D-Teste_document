import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ICompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';
import type { IUserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/IUserDepartments.repository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';

import type { IUpdateCompanyDepartmentService } from './IUpdateCompanyDepartment.service';

@Injectable()
export class UpdateCompanyDepartmentService implements IUpdateCompanyDepartmentService {
  constructor(
    @Inject('IUsersRepository') private readonly usersRepository: IUsersRepository,
    @Inject('IUserDepartmentsRepository') private readonly userDepartmentsRepository: IUserDepartmentsRepository,
    @Inject('ICompanyDepartmentsRepository') private readonly companyDepartmentsRepository: ICompanyDepartmentsRepository
  ) {}

  public async execute(params: IUpdateCompanyDepartmentService.Params): Promise<IUpdateCompanyDepartmentService.Result> {
    const companyDepartment = await this.companyDepartmentsRepository.findByIdNav(params.id);

    if (!companyDepartment) {
      throw new NotFoundException(`Company Department with id = ${params.id} not found`);
    }

    if (companyDepartment.title !== params.title || companyDepartment.description !== params.description) {
      companyDepartment.title = params.title;

      companyDepartment.description = params.description;

      await this.companyDepartmentsRepository.update({
        id: companyDepartment.idNav,
        title: companyDepartment.title,
        companyId: companyDepartment.companyId,
        description: companyDepartment.description
      });
    }

    const userDepartments = companyDepartment.userDepartments;
    const newUserIds = params.userIds;

    const usersToRemove = userDepartments
      .filter((userDepartment) => !newUserIds.includes(userDepartment.user.idNav))
      .map((userDepartment) => userDepartment.userId);

    const usersToAdd = newUserIds.filter((id) => !userDepartments.find((userDepartment) => userDepartment.user.idNav === id));

    if (usersToRemove.length) {
      await this.userDepartmentsRepository.removeUsersFromDepartment(companyDepartment.id, usersToRemove);
    }

    if (usersToAdd.length) {
      const users = await this.usersRepository.findUsersByIds(usersToAdd);
      const newUserDepartments = users.map((user) => ({ userId: user.id, companyDepartmentId: companyDepartment.id }));

      await this.userDepartmentsRepository.addUsersToDepartment(newUserDepartments);
    }

    return this.companyDepartmentsRepository.findByIdNav(params.id);
  }
}
