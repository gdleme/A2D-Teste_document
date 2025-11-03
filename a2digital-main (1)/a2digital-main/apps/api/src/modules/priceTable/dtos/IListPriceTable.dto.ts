export interface IListPriceTableDTO {
  id: string;
  title: string;
  company_price_tables: IListCompanyPriceTable[];
  created_at: Date;
  updated_at: Date;
}

export interface IListCompanyPriceTable {
  id: string;
  expired_at: Date;
}

export interface IListPriceTableFiltersDTO {
  per?: string;
  page?: string;
  createdAt?: string;
  expiredAt?: string;
  document?: string;
  title?: string;
}

export interface IListPriceTableFiltersRepositoryDTO {
  per: number;
  page: number;
  createdAt?: Date;
  expiredAt?: Date;
  document?: string;
  title?: string;
}
