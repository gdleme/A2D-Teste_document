import type { ServiceItemCostPrice } from './ServiceItemCostPrice';

export interface ServiceItemCost {
  id: number;
  idNav: string;
  serviceItemId: number;
  title: string;
  externalId: string;
  serviceItemCostPrices?: ServiceItemCostPrice[];
  createdAt: Date;
  updatedAt: Date;
}
