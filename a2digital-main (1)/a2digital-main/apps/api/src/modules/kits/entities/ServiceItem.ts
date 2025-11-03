import type { ServiceItemCost } from './ServiceItemCost';
import type { ServiceItemPrice } from './ServiceItemPrice';

export interface ServiceItem {
  id: number;
  idNav: string;
  title: string;
  externalId: string;
  serviceItemPrices?: ServiceItemPrice[];
  serviceItemCosts?: ServiceItemCost[];
  createdAt: Date;
  updatedAt: Date;
}
