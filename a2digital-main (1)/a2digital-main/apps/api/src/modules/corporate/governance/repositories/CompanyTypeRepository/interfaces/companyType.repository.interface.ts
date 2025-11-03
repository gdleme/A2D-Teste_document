import type { CompanyType } from 'database';

export interface ICompanyTypeRepository {
  findByOrCreate(title: string): Promise<CompanyType>;
}
