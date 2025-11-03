import type { Company } from 'src/modules/companies/entities/Company.entity';

export interface CompanyPriceTable {
  id: number;
  idNav: string;
  companyId: number;
  company?: Company;
  priceTableId: number;
  expiredAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
