import { Inject, Injectable } from '@nestjs/common';
import type { ICreateCountryDTO } from 'src/modules/addresses/dtos';
import type { Country } from 'src/modules/addresses/entities/Country.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICountriesRepository } from '../ICountries.repository';

@Injectable()
export class CountriesRepository implements ICountriesRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: ICreateCountryDTO): Promise<Country> {
    return this.repository.country.create({ data });
  }
}
