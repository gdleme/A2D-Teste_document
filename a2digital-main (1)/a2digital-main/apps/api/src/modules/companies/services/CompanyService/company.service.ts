import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { Roles, UserTypes } from 'database';
import type { User } from 'src/modules/users/entities/User.entity';
import type { IUserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/IUserProjects.repository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type { IUpdateCompanyDTO } from '../../dtos';
import type { Company } from '../../entities/Company.entity';
import type { ICompaniesRepository } from '../../repositories/CompaniesRepository/ICompanies.repository';
import type { CompanyShareProjectValidator } from '../../validators/companyDepartment.validator';

@Injectable()
export class CompanyService {
  constructor(
    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,

    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,

    @Inject('IUserProjectsRepository')
    private readonly userProjectsRepository: IUserProjectsRepository,

    @Inject('NOTIFICATIONS_SERVICE')
    private client: ClientProxy
  ) {}

  public async findAll({
    companyIds,
    user
  }: { companyIds: string[]; user: Partial<User> }): Promise<Partial<Company>[]> {
    const companies = await this.companiesRepository.findAll({ companyIds, user });

    return companies;
  }

  public async findByTerm(term: string): Promise<Company[]> {
    const companies = await this.companiesRepository.findByTerm(term);

    return companies;
  }

  async update(id: string, updateCompanyDto: IUpdateCompanyDTO): Promise<Company> {
    const company = await this.companiesRepository.findByIdNav(id);
    if (!company) {
      throw new NotFoundException(`Company with ID ${id} not found`);
    }

    Object.assign(company, updateCompanyDto);
    return this.companiesRepository.update(company.idNav, company);
  }

  public async getCompaniesWithProjects(params) {
    return this.companiesRepository.findAllWithProjects(params);
  }

  public async shareCompanyProjects(
    params: CompanyShareProjectValidator & { user: Partial<User> }
  ) {
    let user = await this.usersRepository.findUserByEmail(params.email);

    if (!user) {
      user = await this.usersRepository.create({
        name: params.name,
        email: params.email,
        role: params.role,
        companyId: undefined,
        type: UserTypes.CUSTOMER
      });
    }

    const select =
      params.user.role !== Roles.ADMIN
        ? {
            idNav: true,
            name: true,
            projects: {
              select: { id: true },
              where: { userProjects: { some: { user: { idNav: user.idNav } } } }
            }
          }
        : { idNav: true, name: true, projects: { select: { id: true } } };

    const companies = await this.companiesRepository.findAll({
      companyIds: params.companyIds,
      select: select
    });

    const projectIds = companies.reduce(
      (acc, company) => [...acc, ...company.projects.map((p) => p.id)],
      []
    );

    await this.userProjectsRepository.create(
      projectIds.map((projectId) => ({ projectId, userId: user.id, role: params.role }))
    );

    this.client.emit('companiesProjectsSharedByUser', {
      name: user.name,
      email: user.email,
      companies: companies,
      message: params.message
    });
  }
}
