import type { ServiceItemCostPrice } from 'src/modules/kits/entities/ServiceItemCostPrice';
import type { ServiceItemPrice } from 'src/modules/kits/entities/ServiceItemPrice';
import type { CompanyPriceTable } from '../entities/CompanyPriceTable.entity';
import type { PriceTable } from '../entities/PriceTable.entity';

export interface IUpdatePriceTableDTO {
  title?: string;
  updatedAt?: Date;
}

export interface IUpdatePriceTableAndItemsDTO {
  priceTableId: string;
  companyPriceTable?: IUpdateCompanyPriceDTO;
  serviceItemPrice?: IUpdateServiceItemPriceDTO;
  serviceItemCostPrices?: IUpdateServiceItemCostPriceDTO[];
}

export interface IUpdatePriceTableAndItemsRequestDTO {
  companyPriceTable?: IUpdateCompanyPriceDTO;
  serviceItemPrice?: IUpdateServiceItemPriceDTO;
  serviceItemCostPrices?: IUpdateServiceItemCostPriceDTO[];
}

export interface IUpdateCompanyPriceDTO {
  id: string;
  expiredAt: string;
}

export interface IUpdateServiceItemPriceDTO {
  id: string;
  price: number;
}

export interface IUpdateServiceItemCostPriceDTO {
  id: string;
  price: number;
}

export interface IUpdatePriceTableFormatterDTO {
  priceTable: PriceTable;
  companyPriceTable: CompanyPriceTable | null;
  serviceItemPrice: ServiceItemPrice | null;
  serviceItemCostPrices: ServiceItemCostPrice[];
}
