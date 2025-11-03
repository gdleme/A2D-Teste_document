import type { ICreateCompanyPriceTableDTO } from 'src/modules/priceTable/dtos';
import type { CompanyPriceTable } from 'src/modules/priceTable/entities/CompanyPriceTable';

export interface ICompanyPriceTableRepository {
  create(data: ICreateCompanyPriceTableDTO): Promise<CompanyPriceTable>;
  findByExpiration(): Promise<CompanyPriceTable[]>;
}
