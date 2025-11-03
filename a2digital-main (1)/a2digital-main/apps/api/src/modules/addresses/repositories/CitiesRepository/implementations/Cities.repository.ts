import { Inject, Injectable } from '@nestjs/common';
import type { ICreateCityDTO } from 'src/modules/addresses/dtos';
import type { City } from 'src/modules/addresses/entities/City.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { formatRegexAccents } from 'src/shared/utils/string.utils';

import type { ICitiesRepository } from '../ICities.repository';

@Injectable()
export class CitiesRepository implements ICitiesRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: ICreateCityDTO): Promise<City> {
    return this.repository.city.create({ data });
  }

  public async findByName(name: string): Promise<City | null> {
    return this.repository.city.findFirst({
      where: {
        name: { contains: name, mode: 'insensitive' }
      },
      include: { state: true }
    });
  }

  public async findByNameAndState(name: string, statedId: number): Promise<City | null> {
    return this.repository.city.findFirst({
      where: {
        name: { contains: name, mode: 'insensitive' },
        stateId: statedId
      },
      include: { state: true }
    });
  }

  public async findByStateId(stateId: number): Promise<City[]> {
    return this.repository.city.findMany({
      where: {
        stateId
      }
    });
  }

  public async findByIdNav(cityId: string): Promise<City | null> {
    return this.repository.city.findUnique({
      where: {
        idNav: cityId
      }
    });
  }

  public async findOrCreateByNameAndState(name: string, stateId: number): Promise<City> {
    const cityNameFormatted = formatRegexAccents(name).toLocaleUpperCase();

    const city = await this.findByNameAndState(cityNameFormatted, stateId);

    if (city) {
      return city;
    }

    return this.create({ name: cityNameFormatted, stateId });
  }

  public async findAll(): Promise<Pick<City, 'idNav' | 'name'>[]> {
    return this.repository.city.findMany({
      select: {
        idNav: true,
        name: true,
        state: {
          select: {
            idNav: true,
            name: true
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });
  }

  public async findOrCreateCityAndStateByName(
    cityName: string,
    stateName: string,
    countryId: number
  ): Promise<City> {
    const stateNameFormatted = formatRegexAccents(stateName).toLocaleUpperCase();
    const cityNameFormatted = formatRegexAccents(cityName).toLocaleUpperCase();

    const state = await this.repository.state.findFirst({
      where: { name: { contains: stateNameFormatted, mode: 'insensitive' } }
    });

    if (state) {
      const city = await this.findByNameAndState(cityNameFormatted, state.id);

      if (city) {
        return city;
      }

      return this.repository.city.create({
        data: {
          name: cityNameFormatted,
          stateId: state.id
        }
      });
    }

    return this.repository.city.create({
      data: {
        name: cityNameFormatted,
        state: {
          create: {
            name: stateNameFormatted,
            countryId
          }
        }
      }
    });
  }
}
