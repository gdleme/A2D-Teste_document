import type { City } from './City.entity';
import type { Country } from './Country.entity';

export interface State {
  id: number;
  idNav: string;
  name: string;
  countryId: number;
  country?: Country;
  cities?: City[];
  createdAt: Date;
  updatedAt: Date;
}
