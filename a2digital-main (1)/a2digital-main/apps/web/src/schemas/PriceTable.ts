export interface IListPriceTables {
  data: IListPriceTablesData[];
  meta: IListPriceTablesMeta;
  links: IListPriceTablesLinks;
}

export interface IListPriceTablesData {
  id: string;
  title: string;
  company_price_tables: {
    id: string;
    expired_at: string;
  }[];
  created_at: string;
  updated_at: string;
}

export interface IShowPriceTable {
  id: string;
  title: string;
  company_price_tables: {
    id: string;
    expired_at: string;
  }[];
  service_items: {
    id: string;
    title: string;
    external_id: string;
    updated_at: string;
    service_item_price: {
      id: string;
      price: number;
      city: {
        id: string;
        name: string;
      } | null;
      state: {
        id: string;
        name: string;
      } | null;
    };
    service_item_cost_price: {
      id: string;
      price: number;
      city: {
        id: string;
        name: string;
      } | null;
      state: {
        id: string;
        name: string;
      } | null;
    }[];
    company_price_tables: {
      id: string;
      expired_at: string;
    }[];
  }[];
  created_at: string;
  updated_at: string;
}

export interface IListPriceTablesMeta {
  current_page: number;
  next_page: number | null;
  prev_page: number | null;
  total_count: number;
  total_pages: number;
}

export interface IListPriceTablesLinks {
  first: string;
  last: string;
  next: string | null;
  prev: string | null;
  self: string;
}

export interface PriceTableBulkRequest {
  companyId: string | null;
  expirationDate: Date | null;
}

export interface PriceTableBulk {
  fees: PriceTableItemsBulk;
  costs: PriceTableItemsBulk;
}

export interface PriceTableItemsBulk {
  imported_quantity: number;
  not_imported_quantity: number;
  failed_imports: FailedImport[];
}

export interface FailedImport {
  reason: string;
  data: FailedImportData;
}

export interface FailedImportData {
  servico: string;
  codigo_netoffice: number;
  descricao: string;
  valor: number;
  estado: string;
}

export interface PriceTableRow {
  id: string;
  service: string;
  recordingAt: Date;
  city: string;
  state: string;
  hours: number;
  costs: [];
  updated_at: Date;
}

export interface UpdatePriceTableRequest {
  orderItemPrice?: {
    id: string;
    price: number;
  };
  orderItemCostPrices?: {
    id: string;
    price: number;
  }[];
  companyPriceTable?: {
    id: string;
    expiredAt: string;
  };
}

export interface UpdatePriceTable {
  price_table: {
    id: string;
    title: string;
    created_at: string;
    updated_at: string;
  };
  company_price_table:
    | {
        id: string;
        expired_at: string;
        created_at: string;
        updated_at: string;
      }
    | {};
  order_item_price:
    | {
        id: string;
        price: number;
        city: {
          id: string;
          name: string;
        } | null;
        state: {
          id: string;
          name: string;
        } | null;
        created_at: string;
        updated_at: string;
      }
    | {};
  order_item_cost_prices: {
    id: string;
    price: number;
    city: {
      id: string;
      name: string;
    } | null;
    state: {
      id: string;
      name: string;
    } | null;
    created_at: string;
    updated_at: string;
  }[];
}
