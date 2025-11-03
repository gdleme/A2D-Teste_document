import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import type { IListCompanyDepartmentDTO } from '../../dtos';
import type { ICompanyDepartmentsRepository } from '../../repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';

@Injectable()
export class CompanyDepartmentService {
  constructor(
    @Inject('ICompanyDepartmentsRepository')
    private readonly companyDepartmentsRepository: ICompanyDepartmentsRepository
  ) {}

  public async findOne(id: string) {
    const companyDepartment = await this.companyDepartmentsRepository.findByIdNav(id);

    if (!companyDepartment) {
      throw new NotFoundException(`Company Department with id = ${id} not found`);
    }

    return companyDepartment;
  }

  public async findAll(data: IListCompanyDepartmentDTO) {
    return this.companyDepartmentsRepository.findAllCompanyDepartments(data);
  }

  public async delete(id: string) {
    const companyDepartment = await this.companyDepartmentsRepository.findByIdNav(id);

    if (!companyDepartment) {
      throw new NotFoundException(`Company Department with id = ${id} not found`);
    }

    await this.companyDepartmentsRepository.delete(id);
  }
}
