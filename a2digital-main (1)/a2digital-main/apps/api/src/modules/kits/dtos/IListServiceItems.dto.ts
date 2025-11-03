export interface IListServiceItemsDTO {
  id: string;
  title: string;
  external_id: string;
  service_item_prices: IListServiceItemPricesDTO[];
  service_item_costs: IListServiceItemCostsDTO[];
}

export interface IListServiceItemPricesDTO {
  id: string;
  price: number;
}

export interface IListServiceItemCostsDTO {
  id: string;
  title: string;
  external_id: string;
  service_item_cost_prices: IListServiceItemCostPricesDTO[];
}

export interface IListServiceItemCostPricesDTO {
  id: string;
  price: number;
}
