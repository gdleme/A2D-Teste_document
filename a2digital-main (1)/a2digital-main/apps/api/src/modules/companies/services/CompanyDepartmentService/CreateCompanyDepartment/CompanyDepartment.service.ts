import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { type Company, UserTypes } from 'database';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';

import type { IUserDepartmentsRepository } from '../../../../users/repositories/UserDepartmentsRepository/IUserDepartments.repository';
import type { IUsersRepository } from '../../../../users/repositories/UsersRepository/IUsers.repository';
import type { ICompanyDepartmentsRepository } from '../../../repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';
import type { ICreateCompanyDepartmentService } from './ICompanyDepartment.service';

@Injectable()
export class CreateCompanyDepartmentService implements ICreateCompanyDepartmentService {
  constructor(
    @Inject('IUsersRepository') private readonly usersRepository: IUsersRepository,
    @Inject('ICompaniesRepository') private readonly companiesRepository: ICompaniesRepository,
    @Inject('IUserDepartmentsRepository') private readonly userDepartmentsRepository: IUserDepartmentsRepository,
    @Inject('ICompanyDepartmentsRepository') private readonly companyDepartmentsRepository: ICompanyDepartmentsRepository
  ) {}
  public async execute(params: ICreateCompanyDepartmentService.Params): Promise<ICreateCompanyDepartmentService.Result> {
    const user = await this.usersRepository.findUserById(params.userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${params.userId} not found`);
    }

    let company: Company;

    if (user.type === UserTypes.A2) {
      company = params.companyId ? await this.companiesRepository.findByIdNav(params.companyId) : null;
    } else {
      company = user.company as Company;
    }

    if (!company) {
      throw new NotFoundException(`Company with id = ${params.companyId} not found`);
    }

    const companyDepartments = await Promise.all(
      params.titles.map(async (title) => {
        const companyDepartment = await this.companyDepartmentsRepository.findOrCreateByTitle(company.id, title);

        if (params.userIds.length) {
          const users = await this.usersRepository.findUsersByIds(params.userIds);

          const userDepartments = companyDepartment.userDepartments?.map((item) => item.userId) ?? [];

          const newUserDepartments = users
            .filter((user) => !userDepartments.includes(user.id))
            .map((user) => ({ userId: user.id, companyDepartmentId: companyDepartment.id }));

          if (newUserDepartments.length > 0) {
            await this.userDepartmentsRepository.addUsersToDepartment(newUserDepartments);
          }
        }

        return companyDepartment;
      })
    );

    return companyDepartments;
  }
}
