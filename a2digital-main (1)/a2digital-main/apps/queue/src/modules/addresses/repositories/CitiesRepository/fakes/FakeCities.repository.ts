import { randomUUID } from 'crypto';
import { Inject } from '@nestjs/common';
import type { ICreateCityDTO } from 'src/modules/addresses/dtos';
import type { City } from 'src/modules/addresses/entities/City.entity';
import type { IStatesRepository } from '../../StatesRepository/IStates.repository';
import type { ICitiesRepository } from '../ICities.repository';

export class FakeCitiesRepository implements ICitiesRepository {
  constructor(@Inject('IStatesRepository') private statesRepository: IStatesRepository) {}

  private cities: City[] = [];

  public async create(data: ICreateCityDTO): Promise<City> {
    const currentDate = new Date();

    const city: City = {
      id: this.cities.length + 1,
      idNav: randomUUID(),
      name: data.name,
      stateId: data.stateId,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };

    this.cities.push(city);

    return city;
  }

  public async findById(id: number): Promise<City | null> {
    return this.cities.find((item) => item.id === id) || null;
  }
}
