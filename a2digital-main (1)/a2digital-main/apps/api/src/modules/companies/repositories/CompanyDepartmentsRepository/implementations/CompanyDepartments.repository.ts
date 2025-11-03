import { Inject, Injectable } from '@nestjs/common';
import type {
  ICreateCompanyDepartmentDTO,
  IListCompanyDepartmentDTO,
  IUpdateCompanyDepartmentDTO
} from 'src/modules/companies/dtos';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import type { CompanyDepartmentProject } from 'src/modules/companies/entities/CompanyDepartmentProject.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { ICompanyDepartmentsRepository } from '../ICompanyDepartments.repository';

@Injectable()
export class CompanyDepartmentsRepository implements ICompanyDepartmentsRepository {
  constructor(@Inject(PrismaService) private repository: PrismaService) {}

  public async findByUserId(userId: number): Promise<CompanyDepartment | null> {
    return this.repository.companyDepartment.findFirst({
      where: {
        userDepartments: {
          some: {
            id: userId
          }
        }
      }
    });
  }

  public async create(data: ICreateCompanyDepartmentDTO): Promise<CompanyDepartment> {
    return this.repository.companyDepartment.create({
      data,
      include: { company: true }
    });
  }

  public async findByIdNav(idNav: string): Promise<CompanyDepartment | null> {
    return this.repository.companyDepartment.findUnique({
      where: { idNav },
      include: {
        company: true,
        userDepartments: { include: { user: { select: { id: true, idNav: true, name: true } } } }
      }
    });
  }

  async findManyByIds(companyDepartmentIdNavs: string[]): Promise<CompanyDepartment[] | []> {
    const companyDepartments = await this.repository.companyDepartment.findMany({
      where: {
        idNav: {
          in: companyDepartmentIdNavs
        }
      }
    });

    return companyDepartments;
  }

  public async update(data: IUpdateCompanyDepartmentDTO): Promise<CompanyDepartment> {
    return this.repository.companyDepartment.update({
      where: { idNav: data.id },
      include: { company: true },
      data: { title: data.title, description: data.description }
    });
  }

  public async findAllCompanyDepartments(
    data: IListCompanyDepartmentDTO
  ): Promise<CompanyDepartment[]> {
    return this.repository.companyDepartment.findMany({
      where: {
        company: { idNav: data.companyId || undefined },
        title: { contains: data.title, mode: 'insensitive' }
      },
      include: { userDepartments: { include: { user: { select: { idNav: true, name: true } } } } },
      orderBy: { createdAt: 'desc' }
    });
  }

  public async delete(id: string): Promise<void> {
    await this.repository.companyDepartment.delete({ where: { idNav: id } });
  }

  async findOrCreateByTitle(companyId: number, title: string): Promise<CompanyDepartment> {
    const companyDepartment = await this.repository.companyDepartment.findFirst({
      where: { title, companyId },
      include: { userDepartments: true }
    });

    if (companyDepartment) {
      return companyDepartment;
    }

    return this.repository.companyDepartment.create({
      data: {
        title,
        companyId
      }
    });
  }

  public async associateDepartmentWithProject(
    projectId: number,
    companyDepartmentId: number
  ): Promise<CompanyDepartmentProject> {
    const companyDepartmentProject = await this.repository.companyDepartmentProject.findFirst({
      where: { projectId, companyDepartmentId },
      include: { companyDepartment: true, project: true }
    });

    if (companyDepartmentProject) {
      return companyDepartmentProject;
    }

    return this.repository.companyDepartmentProject.create({
      data: { projectId, companyDepartmentId },
      include: { companyDepartment: true, project: true }
    });
  }
}
