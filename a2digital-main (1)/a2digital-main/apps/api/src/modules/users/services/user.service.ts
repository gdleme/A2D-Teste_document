import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { type Company, Roles, UserTypes } from 'database';

import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { ICompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';
import type { IGovernancesRepository } from 'src/modules/corporate/governance/repositories/GovernancesRepository/governance.repository.interface';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { Report } from 'src/modules/reports/entities/Report.entity';
import {
  type IReportsRepository,
  IReportsRepositoryToken
} from 'src/modules/reports/storage/repositories/ReportsRepository';
import type { User } from 'src/modules/users/entities/User.entity';
import type { UserRequestDTO } from 'src/shared/dtos/userRequest.dto';
import {
  formatRegexAccents,
  removeAllWhitespace,
  removeWhitespace
} from 'src/shared/utils/string.utils';
import { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import type { IBulkCreateUserDTO, IBulkCreateUserErrorDTO } from '../dto/IBulkCreateUser.dto';
import { ERoles } from '../enums/Roles.enum';
import type { IUserDepartmentsRepository } from '../repositories/UserDepartmentsRepository/IUserDepartments.repository';
import {
  type IUserGovernancesRepository,
  IUserGovernancesRepositoryToken
} from '../repositories/UserGovernancesRepository/IUserGovernancesRepository';
import type { IUserProjectsRepository } from '../repositories/UserProjectsRepository/IUserProjects.repository';
import type { IUsersRepository } from '../repositories/UsersRepository/IUsers.repository';
import type { IUserService } from './user.interface';

@Injectable()
export class UserService implements IUserService {
  constructor(
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,

    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,

    @Inject('ICompanyDepartmentsRepository')
    private readonly companyDepartmentsRepository: ICompanyDepartmentsRepository,

    @Inject('IUserProjectsRepository')
    private readonly userProjectsRepository: IUserProjectsRepository,

    @Inject('IProjectRepository')
    private readonly projectsRepository: IProjectRepository,

    @Inject('IUserDepartmentsRepository')
    private readonly userDepartmentsRepository: IUserDepartmentsRepository,

    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,

    @Inject(IUserGovernancesRepositoryToken)
    private readonly userGovernancesRepository: IUserGovernancesRepository,

    @Inject(IReportsRepositoryToken)
    private readonly reportsRepository: IReportsRepository,

    @Inject(XlsxService)
    private readonly xlsxService: XlsxService,

    @Inject('NOTIFICATIONS_SERVICE')
    private client: ClientProxy
  ) {}

  public async create(params: IUserService.CreateParams): Promise<void> {
    let company: Company;
    let governances = [];

    const { companyId, email, name, projectIds = [], projectRole, role } = params;
    const domainUserA2 = process.env.DOMAIN_FROM_A2_USER;

    const type = email?.includes(domainUserA2) ? 'A2' : 'CUSTOMER';

    let user = await this.usersRepository.findUserByEmail(email);

    if (companyId) {
      company = await this.companiesRepository.findByIdNav(companyId);

      if (!company) {
        throw new NotFoundException(`Company with id = ${companyId} not found`);
      }
    }

    if (params.shareGovernance && company && role !== Roles.ADMIN) {
      governances = await this.governancesRepository.findByOwnerId(company.id);

      if (governances.length === 0) {
        throw new ConflictException(`Governance with ownerId = ${company.id} not found`);
      }
    }

    if (!user) {
      user = await this.usersRepository.create({
        email,
        name,
        type,
        role,
        companyId: role === Roles.ADMIN ? company?.id : undefined
      });
    }

    const projectAddIds: number[] = [];

    if (projectIds.length) {
      for await (const projectId of projectIds) {
        const project = await this.projectsRepository.findByIdNav(projectId);

        if (!project) {
          throw new NotFoundException(`Project with id = ${projectId} not found`);
        }

        projectAddIds.push(project.id);
      }
    }

    if (projectAddIds.length) {
      await this.userProjectsRepository.create(
        projectAddIds.map((id) => ({ userId: user.id, projectId: id, role: projectRole }))
      );
    }

    if (params.shareGovernance && company && role !== Roles.ADMIN) {
      await this.userGovernancesRepository.createMany(
        governances.map(({ id }) => ({ userId: user.id, governanceId: id, role }))
      );
    }

    this.client.emit('userCreation', { email: user.email });
  }

  public async findById(id: string, preload?: string[]): Promise<User> {
    let user: any;
    const includes: Record<string, any> = {};

    if (preload.includes('userProjects')) {
      includes.userProjects = {
        select: {
          role: true,
          project: { select: { idNav: true, title: true } }
        }
      };
    }

    user = await this.usersRepository.findUserById(id, includes);

    if (!user) {
      throw new NotFoundException(`User with id = ${id} not found.`);
    }

    if (user.role === Roles.VISITOR || user.role === Roles.OWNER) {
      const hasProjects = await this.usersRepository.hasUserProjects(user.id);
      const hasGovernances = await this.usersRepository.hasUserGovernances(user.id);

      user = { ...user, hasProjects, hasGovernances };
    }

    return user;
  }

  public async findAll(params: IUserService.FindAllParams): Promise<IUserService.Result[]> {
    let companyId = undefined;

    if (params.userType === UserTypes.CUSTOMER) {
      const user = await this.findById(params.userId, []);

      companyId = user.companyId;
    }

    return this.usersRepository.list({
      companyId,
      per: params.per,
      page: params.page,
      name: params.name,
      include: params.include,
      userType: params.userType
    });
  }

  public async update(params: IUserService.UpdateParams): Promise<void> {
    const { projects = [] } = params;

    const user = await this.findById(params.id, ['userProjects']);

    let company: Company | null = null;

    if (params.role === Roles.ADMIN && params.companyId) {
      company = await this.companiesRepository.findByIdNav(params.companyId);
      if (!company) {
        throw new NotFoundException(`Company with id = ${params.companyId} not found`);
      }
    }

    await this.usersRepository.update(user.idNav, {
      role: params.role,
      name: params.name,
      email: params.email,
      companyId: params.role === Roles.ADMIN ? company?.id : null
    });

    const existingProjects = user.userProjects.map(({ project, role }) => ({
      projectId: project.idNav,
      role: role
    }));

    const toAdd = projects.filter(
      (newProj) =>
        !existingProjects.some(
          ({ projectId, role }) => projectId === newProj.projectId && role === newProj.projectRole
        )
    );

    const toRemove = existingProjects.filter(
      (existing) =>
        !projects.some(
          (newProj) =>
            newProj.projectId === existing.projectId && newProj.projectRole === existing.role
        )
    );

    const projectIds = toAdd.map((item) => item.projectId);

    const projectsFiltered = await this.projectsRepository.findManyByIds(projectIds);

    const projectMap = new Map(projectsFiltered.map((project) => [project.idNav, project]));

    for await (const { projectId, projectRole } of toAdd) {
      const project = projectMap.get(projectId);

      if (project && projectRole) {
        await this.userProjectsRepository.create([
          { projectId: project.id, role: projectRole, userId: user.id }
        ]);
      }
    }

    for (const { projectId, role } of toRemove) {
      const userProject = user.userProjects.find(
        (up) => up.project.idNav === projectId && up.role === role
      );

      if (userProject) {
        await this.userProjectsRepository.delete(userProject.id);
      }
    }

    if (toAdd.length > 0) {
      this.client.emit('userCreation', { email: user.email });
    }
  }

  async generateBulkCreationCsv(type: UserTypes): Promise<Buffer> {
    const columns = ['nome', 'email', 'areas', 'perfil'];
    const data = ['Jonh', 'John@exemplo.com', 'financeiro, social', 'colaborador'];

    if (type === UserTypes.A2) {
      columns.push('companhia');
      data.push('exemplo cia');
    }

    const file = await this.xlsxService.generateCsv('bulk-user-creation', columns, data);

    return file;
  }

  async bulkCreation(
    file: Express.Multer.File,
    userRequest: UserRequestDTO
  ): Promise<IBulkCreateUserDTO> {
    const domainUserA2 = process.env.DOMAIN_FROM_A2_USER;
    const data = await this.xlsxService.readFile(file);

    const user = await this.usersRepository.findUserById(userRequest.idNav);

    if (!user) {
      throw new NotFoundException(`User with id = ${userRequest.idNav} not found`);
    }

    const massUserCreation = data.map((userData) => ({
      name: userData.nome ? removeWhitespace(userData.nome) : userData.nome,
      email: userData.email ? removeWhitespace(userData.email) : userData.email,
      role: userData.perfil
        ? ERoles[removeWhitespace(userData.perfil).toUpperCase()] || userData.perfil.toUpperCase()
        : userData.perfil,
      type: userData.email?.includes(domainUserA2) ? UserTypes.A2 : UserTypes.CUSTOMER,
      companyId: user.type === UserTypes.A2 ? userData.companhia : user.company.id,
      departments: userData.areas
        ? removeAllWhitespace(formatRegexAccents(userData.areas)).toLowerCase().split(',')
        : userData.areas
    }));

    const errors: IBulkCreateUserErrorDTO[] = [];

    for (let i = massUserCreation.length - 1; i >= 0; i--) {
      const userData = massUserCreation[i];

      if (userData.name === undefined || userData.email === undefined) {
        errors.push({
          email: userData.email || null,
          reason: 'name or email not provided'
        });

        massUserCreation.splice(i, 1);

        continue;
      }

      if (!Object.values(Roles).includes(userData.role)) {
        errors.push({
          email: userData.email,
          reason: `Role ${userData.role} does not exists`
        });

        massUserCreation.splice(i, 1);

        continue;
      }

      if (userData.companyId === undefined) {
        errors.push({
          email: userData.email,
          reason: `Company with name = ${userData.companyId} not found`
        });

        massUserCreation.splice(i, 1);

        continue;
      }

      if (typeof userData.companyId === 'string') {
        userData.companyId = removeWhitespace(userData.companyId);

        const company = await this.companiesRepository.findByName(userData.companyId);

        if (!company) {
          errors.push({
            email: userData.email,
            reason: `Company with name = ${userData.companyId} not found`
          });

          massUserCreation.splice(i, 1);

          continue;
        }

        userData.companyId = company.id;
      } else if (user.type === UserTypes.A2 && typeof userData.companyId === 'number') {
        const company = await this.companiesRepository.findByExternalId(
          userData.companyId.toString()
        );

        if (!company) {
          errors.push({
            email: userData.email,
            reason: `Company with external_id = ${userData.companyId} not found`
          });

          massUserCreation.splice(i, 1);

          continue;
        }

        userData.companyId = company.id;
      }

      const emailUserAlreadyExists = await this.usersRepository.findUserByEmail(userData.email);

      if (emailUserAlreadyExists) {
        errors.push({
          email: userData.email,
          reason: 'E-mail already exists'
        });

        massUserCreation.splice(i, 1);
      }
    }

    const createUsers = massUserCreation.map(
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      ({ departments, ...rest }) => rest
    );

    const { count } = await this.usersRepository.createMany(createUsers);

    const usersSuccess: string[] = [];
    const departmentsErrors: IBulkCreateUserErrorDTO[] = [];

    const userPromises = massUserCreation.map(async (user) => {
      if (user.departments?.length) {
        const departmentPromises = user.departments.map(async (departmentTitle) => {
          try {
            const department = await this.companyDepartmentsRepository.findOrCreateByTitle(
              user.companyId,
              departmentTitle
            );

            const createdUser = await this.usersRepository.findUserByEmail(user.email);

            if (!createdUser) {
              departmentsErrors.push({
                email: user.email,
                reason: 'User created! Failure to assign departments'
              });
              return null;
            }

            await this.userDepartmentsRepository.create({
              userId: createdUser.id,
              companyDepartmentId: department.id
            });

            return department;
          } catch (error) {
            console.error('Erro durante o processamento:', error);
            return null;
          }
        });

        return Promise.all(departmentPromises);
      }

      return null;
    });

    await Promise.all(userPromises);

    createUsers.map((user) => {
      usersSuccess.push(user.name);

      this.client.emit('userCreation', { email: user.email });
    });

    const result: IBulkCreateUserDTO = {
      importedQuantity: count,
      usersSuccess: usersSuccess,
      notImportedQuantity: errors.length,
      failedImports: errors.concat(departmentsErrors)
    };

    return result;
  }

  public async delete(id: string): Promise<void> {
    const user = await this.findById(id);

    return this.usersRepository.delete(user.idNav);
  }

  public async listReportsByUserId(userId: string): Promise<Report[]> {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found.`);
    }

    return this.reportsRepository.findByCreatedBy(user.id);
  }
}
