import { Inject, Injectable } from '@nestjs/common';
import type { ICreateCountryDTO } from 'src/modules/addresses/dtos';
import type { Country } from 'src/modules/addresses/entities/Country.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { formatRegexAccents } from 'src/shared/utils/string.utils';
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

  public async findByName(name: string): Promise<Country | null> {
    return this.repository.country.findFirst({
      where: {
        name: { contains: name, mode: 'insensitive' }
      },
      include: {
        states: true
      }
    });
  }

  public async findAll(): Promise<Pick<Country, 'idNav' | 'name'>[]> {
    return this.repository.country.findMany({
      select: {
        idNav: true,
        name: true
      }
    });
  }

  public async findByIdNav(countryId: string): Promise<Country | null> {
    return this.repository.country.findUnique({
      where: {
        idNav: countryId
      },
      include: {
        states: { orderBy: { name: 'asc' } }
      }
    });
  }

  public async findOrCreateByName(name: string): Promise<Country | null> {
    const countryName = formatRegexAccents(name).toLocaleUpperCase();

    const country = await this.findByName(countryName);

    if (country) {
      return country;
    }

    return this.create({ name: countryName });
  }
}
