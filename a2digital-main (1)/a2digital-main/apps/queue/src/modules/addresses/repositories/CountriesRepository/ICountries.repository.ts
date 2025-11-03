import type { ICreateCountryDTO } from '../../dtos';
import type { Country } from '../../entities/Country.entity';

export interface ICountriesRepository {
  create(data: ICreateCountryDTO): Promise<Country>;
}
