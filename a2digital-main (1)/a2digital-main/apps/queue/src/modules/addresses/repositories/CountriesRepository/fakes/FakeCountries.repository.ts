import { randomUUID } from 'crypto';
import { Inject } from '@nestjs/common';
import type { ICreateCountryDTO } from 'src/modules/addresses/dtos';
import type { Country } from 'src/modules/addresses/entities/Country.entity';
import type { IStatesRepository } from '../../StatesRepository/IStates.repository';
import type { ICountriesRepository } from '../ICountries.repository';

export class FakeCountriesRepository implements ICountriesRepository {
  constructor(@Inject('IStatesRepository') private statesRepository: IStatesRepository) {}

  private countries: Country[] = [];

  public async create(data: ICreateCountryDTO): Promise<Country> {
    const currentDate = new Date();

    const country: Country = {
      id: this.countries.length + 1,
      idNav: randomUUID(),
      name: data.name,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };

    this.countries.push(country);

    return country;
  }
}
