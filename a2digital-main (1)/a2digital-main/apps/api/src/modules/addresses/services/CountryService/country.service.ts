import {
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import type { Country } from '../../entities/Country.entity';
import type { ICountriesRepository } from '../../repositories/CountriesRepository/ICountries.repository';

@Injectable()
export class CountryService {
  constructor(
    @Inject('ICountriesRepository')
    private readonly countriesRepository: ICountriesRepository
  ) {}

  public async findAll(): Promise<Pick<Country, 'idNav' | 'name'>[]> {
    const countries = await this.countriesRepository.findAll();

    return countries;
  }

  public async findByCountryId(countryId: string): Promise<Country> {
    const country = countryId.toLocaleUpperCase() === 'BRASIL'
      ? await this.countriesRepository.findByName(countryId)
      : await this.countriesRepository.findByIdNav(countryId);

    if (!country) {
      throw new NotFoundException(`Country with id = ${countryId} not found`);
    }

    return country;
  }
}
