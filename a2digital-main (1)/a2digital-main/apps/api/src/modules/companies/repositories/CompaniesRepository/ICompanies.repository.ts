import type { ICreateCompanyDTO, IUpdateCompanyDTO } from 'src/modules/companies/dtos';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { IFindAllCompanyWithLogsDTO } from '../../dtos/IFindAllCompanyWithLogsDTO';
import type { IFindAllWithProjectsDTO } from '../../dtos/IFindAllWithProjects.dto';
import type { IFindAllCompanyDTO } from '../../dtos/IIFindAllCompany.dto';

export interface ICompaniesRepository {
  create(data: ICreateCompanyDTO): Promise<Company>;
  findAll(params?: IFindAllCompanyDTO): Promise<Partial<Company>[]>;
  findByExternalId(externalId: string): Promise<Company | null>;
  findById(id: number): Promise<Company | null>;
  findByIdNav(idNav: string): Promise<Company | null>;
  findByName(name: string): Promise<Company | null>;
  findByTerm(term: string): Promise<Company[]>;
  findByDocument(document: string): Promise<Company | null>;
  update(companyId: string, data: IUpdateCompanyDTO): Promise<Company>;
  findByUserId(userId: string): Promise<Company | null>;
  getTopCompaniesAndOrders(): Promise<{
    id: number;
    companyName: string;
    totalProjects: number;
    ongoingProjects: number;
    completedProjects: number;
  } | null>;
  getCompaniesIntegrationCount(): Promise<number>;
  findByCompanyIdNavWithProjectsAndUsersCount(idNav: string): Promise<Company | null>;
  findAllCompanyWithLogs(
    data: IFindAllCompanyWithLogsDTO
  ): Promise<{ companies: Company[]; count: number }>;

  findAllWithProjects(filters: IFindAllWithProjectsDTO): Promise<{
    totalCompanies: number;
    totalProjects: number;
    companies: Array<Partial<Company>>;
  }>;
}
