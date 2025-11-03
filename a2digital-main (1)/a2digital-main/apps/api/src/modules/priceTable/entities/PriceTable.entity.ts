import type { ServiceItemCostPrice } from 'src/modules/kits/entities/ServiceItemCostPrice';
import type { ServiceItemPrice } from 'src/modules/kits/entities/ServiceItemPrice';
import type { CompanyPriceTable } from './CompanyPriceTable.entity';

export interface PriceTable {
  id: number;
  idNav: string;
  title: string;
  companyPriceTables?: CompanyPriceTable[];
  serviceItemPrices?: ServiceItemPrice[];
  serviceItemCostPrices?: ServiceItemCostPrice[];
  createdAt: Date;
  updatedAt: Date;
}
