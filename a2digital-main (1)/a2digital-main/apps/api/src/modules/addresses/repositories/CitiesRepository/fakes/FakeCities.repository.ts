import { randomUUID } from 'node:crypto';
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

  public async findByName(name: string): Promise<City | null> {
    return this.cities.find((item) => item.name === name) || null;
  }

  public async findByStateId(stateId: number): Promise<City[]> {
    return this.cities.filter((item) => item.stateId === stateId);
  }

  public async findByIdNav(cityId: string): Promise<City | null> {
    return this.cities.find((item) => item.idNav === cityId);
  }

  public async findOrCreateByNameAndState(name: string, stateId: number): Promise<City> {
    const city = await this.findByName(name);

    if (city) {
      return city;
    }

    return this.create({ name, stateId });
  }

  public async findAll(): Promise<Pick<City, 'idNav' | 'name'>[]> {
    const cities = this.cities.map((city) => ({
      idNav: city.idNav,
      name: city.name
    }));

    return cities;
  }

  public async findOrCreateCityAndStateByName(cityName: string, stateName: string, countryId: number): Promise<City> {
    let state = await this.statesRepository.findByName(stateName);

    if (state) {
      const city = await this.findByNameAndState(cityName, state.id);

      if (city) {
        return city;
      }

      return this.create({
        name: cityName,
        stateId: state.id
      });
    }

    state = await this.statesRepository.create({
      name: stateName,
      countryId
    });

    return this.create({
      name: cityName,
      stateId: state.id
    });
  }

  public async findByNameAndState(name: string, statedId: number): Promise<City> {
    return this.cities.find((item) => item.name === name && item.stateId === statedId);
  }
}
