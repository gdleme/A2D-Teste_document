import { randomUUID } from 'crypto';
import { Inject } from '@nestjs/common';
import type { ICreateCompanyDepartmentDTO, IListCompanyDepartmentDTO, IUpdateCompanyDepartmentDTO } from 'src/modules/companies/dtos';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import type { CompanyDepartmentProject } from 'src/modules/companies/entities/CompanyDepartmentProject.entity';
import type { IUserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/IUserDepartments.repository';

import type { ICompanyDepartmentsRepository } from '../ICompanyDepartments.repository';

export class FakeCompanyDepartmentsRepository implements ICompanyDepartmentsRepository {
  constructor(
    @Inject('IUserDepartmentsRepository')
    private readonly userDepartmentsRepository: IUserDepartmentsRepository
  ) {}

  private companyDepartments: CompanyDepartment[] = [];
  private companyProjectDepartments: CompanyDepartmentProject[] = [];

  public async create(data: ICreateCompanyDepartmentDTO): Promise<CompanyDepartment> {
    const currentDate = new Date();

    const companyDepartment = {
      id: this.companyDepartments.length + 1,
      idNav: randomUUID(),
      title: data.title,
      description: data.description,
      companyId: data.companyId,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    this.companyDepartments.push(companyDepartment);

    return companyDepartment;
  }

  public async findByIdNav(idNav: string): Promise<CompanyDepartment | null> {
    return this.companyDepartments.find((item) => item.idNav === idNav) || null;
  }

  async findManyByIds(companyDepartmentIdNavs: string[]): Promise<CompanyDepartment[] | []> {
    const companyDepartments = this.companyDepartments.filter((companyDepartment) =>
      companyDepartmentIdNavs?.includes(companyDepartment.idNav)
    );

    return companyDepartments;
  }

  public async update(data: IUpdateCompanyDepartmentDTO): Promise<CompanyDepartment> {
    const findIndex = this.companyDepartments.findIndex((item) => item.idNav === data.id);

    if (findIndex < 0) return null;

    const companyDepartment = await this.findByIdNav(data.id);

    if (!companyDepartment) return;

    this.companyDepartments[findIndex] = Object.assign(this.companyDepartments[findIndex], data);

    return this.companyDepartments[findIndex];
  }

  public async createWithCompanyAndDepartments(data: CompanyDepartment): Promise<CompanyDepartment> {
    const companyDepartment: CompanyDepartment = {
      id: this.companyDepartments.length + 1,
      idNav: data.idNav,
      title: data.title,
      description: data.description,
      companyId: data.companyId,
      company: data.company,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.companyDepartments.push(companyDepartment);

    return companyDepartment;
  }
  public async findAllCompanyDepartments(data: IListCompanyDepartmentDTO): Promise<CompanyDepartment[]> {
    const companyDepartments = this.companyDepartments.filter((item) => {
      if (data?.title && data?.companyId) {
        return item.title.includes(data.title) && item.company.idNav === data.companyId;
      }

      if (data?.title) {
        return item.title.includes(data.title);
      }

      if (data?.companyId) {
        return item.company.idNav === data.companyId;
      }

      return true;
    });

    return companyDepartments;
  }

  public async delete(id: string): Promise<void> {
    this.companyDepartments = this.companyDepartments.filter((item) => item.idNav !== id);
  }

  async findOrCreateByTitle(companyId: number, title: string): Promise<CompanyDepartment> {
    const companyDepartment = this.companyDepartments.find((item) => item.companyId === companyId && item.title === title) || null;

    if (companyDepartment) {
      return companyDepartment;
    }

    return this.create({ companyId, title, description: '' });
  }

  public async associateDepartmentWithProject(projectId: number, companyDepartmentId: number): Promise<CompanyDepartmentProject> {
    const companyProjectDepartment: CompanyDepartmentProject = {
      id: this.companyProjectDepartments.length + 1,
      idNav: randomUUID(),
      projectId,
      companyDepartmentId,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.companyProjectDepartments.push(companyProjectDepartment);

    return companyProjectDepartment;
  }

  async findByUserId(userId: number): Promise<CompanyDepartment | null> {
    const userDepartments = await this.userDepartmentsRepository.findByUserId(userId);

    if (userDepartments.length === 0) {
      return null;
    }

    const companyDepartmentsIds = userDepartments.map((userDepartment) => userDepartment.companyDepartmentId);

    const companyDepartments = this.companyDepartments.find((companyDepartment) => companyDepartmentsIds.includes(companyDepartment.id));

    return {
      ...companyDepartments,
      userDepartments: [userDepartments.find((userDepartment) => userDepartment.companyDepartmentId === companyDepartments.id) as any]
    };
  }
}
