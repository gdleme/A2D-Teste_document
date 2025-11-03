export interface Service {
  id: string;
  title: string;
  externalId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ServiceWithItemsAndPrices {
  id: string;
  title: string;
  external_id: string;
  service_item_prices: ServicePrices[];
  service_item_costs: ServiceItemCost[];
}

export interface ServicePrices {
  id: string;
  price: number;
}

export interface ServiceItemCost {
  id: string;
  title: string;
  external_id: string;
  service_item_cost_prices: ServicePrices[];
}

export interface CreateServiceInNetOffice {
  id: string;
  protocol: string;
}

export interface ICreateOtherServiceDTO {
  cities: {
    id: string;
    label: string;
  };
  services: {
    id: string;
    label: string;
  };
  description: string;
}
