/* eslint-disable @typescript-eslint/no-explicit-any */
import { randomInt } from 'crypto';
import type { ICreateCompanyDTO } from 'src/modules/companies/dtos/ICreateCompany.dto';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Report } from 'src/modules/reports/entities/Report.entity';
import type { ICompaniesRepository } from '../ICompanies.repository';

export class FakeCompaniesRepository implements ICompaniesRepository {
  private companies: Company[] = [];

  constructor() {}

  public async create(data: ICreateCompanyDTO): Promise<Company> {
    const company = {
      id: randomInt(0, 20),
      idNav: randomInt(0, 20).toString(),
      document: data.document,
      externalId: data.externalId,
      name: data.name,
      createdAt: new Date(),
      updatedAt: new Date(),
      netofficeIntegration: false
    };

    this.companies.push(company);
    return company;
  }

  public async findAll(): Promise<Pick<Company, 'idNav' | 'name' | 'externalId'>[] | []> {
    const companies = this.companies.map((company) => ({
      idNav: company.idNav,
      name: company.name,
      externalId: company.externalId
    }));

    return companies;
  }

  public async findByExternalId(externalId: string): Promise<Company | null> {
    return this.companies.find((item) => item.externalId === externalId) || null;
  }

  public async findById(id: number): Promise<Company | null> {
    return this.companies.find((item) => item.id === id) || null;
  }

  public async findByDocument(document: string): Promise<Company | null> {
    return this.companies.find((item) => item.document === document) || null;
  }

  public async update(companyId: string, data: any): Promise<Company> {
    const findIndex = this.companies.findIndex((findCompany) => findCompany.idNav === companyId);

    if (findIndex < 0) {
      return null;
    }

    this.companies[findIndex] = Object.assign(this.companies[findIndex], data);

    return this.companies[findIndex];
  }

  public async findByNetofficeIntegration(
    netofficeIntegration: boolean
  ): Promise<Pick<Company, 'idNav' | 'name' | 'externalId'>[] | []> {
    const companies = this.companies.map((company) => ({
      idNav: company.idNav,
      name: company.name,
      externalId: company.externalId,
      netofficeIntegration: netofficeIntegration
    }));

    return companies;
  }

  public async findAllWithProjects(_filters: Report['filters']): Promise<Array<Partial<Company>>> {
    throw new Error('Method not implemented.');
  }
}
