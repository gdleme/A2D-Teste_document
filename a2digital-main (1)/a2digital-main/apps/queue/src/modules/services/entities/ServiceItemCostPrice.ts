import type { City } from 'src/modules/addresses/entities/City.entity';
import type { State } from 'src/modules/addresses/entities/State.entity';
import type { ServiceItemCost } from './ServiceItemCost';

export interface ServiceItemCostPrice {
  id: number;
  idNav: string;
  serviceItemCostsId: number;
  priceTableId: number;
  cityId?: number;
  city?: City;
  stateId?: number;
  state?: State;
  price: number;
  serviceItemCost?: ServiceItemCost;
  createdAt: Date;
  updatedAt: Date;
}
