import type { ICreateCompanyDTO, IUpdateCompanyDTO } from 'src/modules/companies/dtos';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Report } from 'src/modules/reports/entities/Report.entity';

export interface ICompaniesRepository {
  create(data: ICreateCompanyDTO): Promise<Company>;
  findAll(): Promise<Pick<Company, 'idNav' | 'name' | 'externalId'>[] | []>;
  findByExternalId(externalId: string): Promise<Company | null>;
  findByNetofficeIntegration(
    netofficeIntegration: boolean
  ): Promise<Pick<Company, 'idNav' | 'name' | 'externalId'>[] | []>;
  findById(id: number): Promise<Company | null>;
  findByDocument(document: string): Promise<Company | null>;
  update(companyId: string, data: IUpdateCompanyDTO): Promise<Company>;

  findAllWithProjects(filters: Report['filters']): Promise<Array<Partial<Company>>>;
}
