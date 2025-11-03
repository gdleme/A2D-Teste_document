import type { City } from 'src/modules/addresses/entities/City.entity';
import type { State } from 'src/modules/addresses/entities/State.entity';
import type { ServiceItem } from './ServiceItem';

export interface ServiceItemPrice {
  id: number;
  idNav: string;
  serviceItemId: number;
  priceTableId: number;
  cityId?: number;
  city?: City;
  stateId?: number;
  state?: State;
  price: number;
  cost?: number;
  serviceItem?: ServiceItem;
  createdAt: Date;
  updatedAt: Date;
}
