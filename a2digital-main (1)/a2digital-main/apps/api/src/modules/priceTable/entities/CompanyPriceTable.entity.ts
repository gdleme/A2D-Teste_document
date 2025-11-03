import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { PriceTable } from './PriceTable.entity';

export interface CompanyPriceTable {
  id: number;
  idNav: string;
  companyId: number;
  company?: Company;
  priceTableId: number;
  priceTable?: PriceTable;
  expiredAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
