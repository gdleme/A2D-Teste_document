import type { ICreateCountryDTO } from '../../dtos';
import type { Country } from '../../entities/Country.entity';

export interface ICountriesRepository {
  create(data: ICreateCountryDTO): Promise<Country>;
  findByName(name: string): Promise<Country | null>;
  findAll(): Promise<Pick<Country, 'idNav' | 'name'>[]>;
  findByIdNav(countryId: string): Promise<Country | null>;
  findOrCreateByName(name: string): Promise<Country | null>;
}
