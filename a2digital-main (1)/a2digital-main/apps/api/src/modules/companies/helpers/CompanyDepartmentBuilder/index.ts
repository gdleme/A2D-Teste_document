import { randomUUID } from 'crypto';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';

export class CompanyDepartmentBuilder {
  private companyDepartmentData: CompanyDepartment;

  constructor(id: number) {
    const now = new Date();
    this.companyDepartmentData = {
      id: id,
      idNav: randomUUID(),
      title: 'any_title',
      description: 'any_description',
      companyId: 1,
      createdAt: now,
      updatedAt: now
    };
  }

  public setTitle(title: string) {
    this.companyDepartmentData.title = title;
    return this;
  }

  public setDescription(description: string) {
    this.companyDepartmentData.description = description;
    return this;
  }

  public setCompanyId(companyId: number) {
    this.companyDepartmentData.companyId = companyId;
    return this;
  }

  public setCompany(company: Company) {
    this.companyDepartmentData.company = company;
    return this;
  }

  public build() {
    return this.companyDepartmentData;
  }
}
