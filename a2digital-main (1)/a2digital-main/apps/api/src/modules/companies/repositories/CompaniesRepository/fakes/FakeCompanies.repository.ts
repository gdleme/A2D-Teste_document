import { randomInt } from 'node:crypto';
import { Inject } from '@nestjs/common';
import type { ICreateCompanyDTO } from 'src/modules/companies/dtos/ICreateCompany.dto';
import type { IFindAllCompanyWithLogsDTO } from 'src/modules/companies/dtos/IFindAllCompanyWithLogsDTO';
import type { IFindAllWithProjectsDTO } from 'src/modules/companies/dtos/IFindAllWithProjects.dto';
import type { IFindByIdCompanyWithLogsDTO } from 'src/modules/companies/dtos/IFindByIdCompanyWithLogs.dto';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type { ICompaniesRepository } from '../ICompanies.repository';

export class FakeCompaniesRepository implements ICompaniesRepository {
  private companies: Company[] = [];

  constructor(@Inject('IUsersRepository') private usersRepository: IUsersRepository) {}
  public async findAllWithProjects(_filters: IFindAllWithProjectsDTO): Promise<any> {
    throw new Error('Method not implemented.');
  }

  public async findByExternalId(externalId: string): Promise<Company | null> {
    return this.companies.find((item) => item.externalId === externalId) || null;
  }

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

  public async findById(id: number): Promise<Company | null> {
    return this.companies.find((item) => item.id === id) || null;
  }

  public async findAll(): Promise<Company[] | []> {
    const companies = this.companies;

    return companies;
  }

  public async findByIdNav(idNav: string): Promise<Company | null> {
    return this.companies.find((item) => item.idNav === idNav) || null;
  }

  public async findByName(name: string): Promise<Company | null> {
    return this.companies.find((item) => item.name === name) || null;
  }

  public async findByDocument(document: string): Promise<Company | null> {
    return this.companies.find((item) => item.document === document) || null;
  }

  public async findByTerm(term: string): Promise<Company[] | []> {
    const companies = this.companies.filter(
      (company) => company.name.includes(term) || company.document.includes(term)
    );

    return companies;
  }

  public async update(companyId: string, data: Company): Promise<Company> {
    const findIndex = this.companies.findIndex((findCompany) => findCompany.idNav === companyId);

    if (findIndex < 0) {
      return null;
    }

    this.companies[findIndex] = Object.assign(this.companies[findIndex], data);

    return this.companies[findIndex];
  }

  public async findByUserId(userId: string): Promise<Company | null> {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      return null;
    }

    return this.companies.find((company) => company.id === user.companyId) || null;
  }

  public async getTopCompaniesAndOrders(): Promise<{
    id: number;
    companyName: string;
    totalProjects: number;
    ongoingProjects: number;
    completedProjects: number;
  } | null> {
    throw new Error('Method not implemented.');
  }

  public async findIntegrationByStatus(_status: boolean): Promise<Company[]> {
    throw new Error('Method not implemented.');
  }

  public async findAllCompanyWithLogs(
    _data: IFindAllCompanyWithLogsDTO
  ): Promise<{ companies: Company[]; count: number }> {
    throw new Error('Method not implemented.');
  }

  public async getCompaniesIntegrationCount(): Promise<number> {
    return this.companies.filter((company) => company.netofficeIntegration).length;
  }

  public async findByCompanyIdNavWithProjectsAndUsersCount(
    _idNav: string
  ): Promise<Company | null> {
    throw new Error('Method not implemented.');
  }

  public async findByIdCompanyWithLogs(
    _data: IFindByIdCompanyWithLogsDTO
  ): Promise<{ companies: Company[]; count: number }> {
    throw new Error('Method not implemented.');
  }
}
