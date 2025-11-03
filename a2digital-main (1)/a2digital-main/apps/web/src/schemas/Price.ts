export interface Price {
  id: string;
  title: string;
  companyPriceTables: any[];
  created_at: string;
  updated_at: string;
}

export interface IListPricesMeta {
  current_page: number;
  next_page: number | null;
  prev_page: number | null;
  total_count: number;
  total_pages: number;
}

export interface IListPricesLinks {
  first: string;
  last: string;
  next: string | null;
  prev: string | null;
  self: string;
}

export interface IListPrices {
  data: Price[];
  meta: IListPricesMeta;
  links: IListPricesLinks;
}
