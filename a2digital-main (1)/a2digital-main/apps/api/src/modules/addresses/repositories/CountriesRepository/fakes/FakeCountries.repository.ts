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

  public async findByName(name: string): Promise<Country | null> {
    const countryExists = this.countries.find(
      (item) => item.name.toLocaleUpperCase() === name.toLocaleUpperCase());

    if (!countryExists) {
      return null;
    }

    const states = await this.statesRepository.findByCountryId(countryExists.id);

    return Object.assign({ ...countryExists }, { states });
  }

  public async findAll(): Promise<Pick<Country, 'idNav' | 'name'>[]> {
    const countries = this.countries.map((country) => ({
      idNav: country.idNav,
      name: country.name
    }));

    return countries;
  }

  public async findByIdNav(countryId: string): Promise<Country | null> {
    const countryExists = this.countries.find((item) => item.idNav === countryId);

    if (!countryExists) {
      return null;
    }

    const states = await this.statesRepository.findByCountryId(countryExists.id);

    return Object.assign({ ...countryExists }, { states });
  }

  public async findOrCreateByName(name: string): Promise<Country> {
    const country = await this.findByName(name);

    if (country) {
      return country;
    }

    return this.create({ name });
  }
}
