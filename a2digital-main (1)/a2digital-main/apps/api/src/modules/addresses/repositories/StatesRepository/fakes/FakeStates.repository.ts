import { randomUUID } from 'node:crypto';
import { Inject } from '@nestjs/common';
import type { ICreateStateDTO } from 'src/modules/addresses/dtos';
import type { State } from 'src/modules/addresses/entities/State.entity';
import type { ICitiesRepository } from '../../CitiesRepository/ICities.repository';
import type { IStatesRepository } from '../IStates.repository';

export class FakeStatesRepository implements IStatesRepository {
  constructor(@Inject('ICitiesRepository') private citiesRepository: ICitiesRepository) {}

  private states: State[] = [];

  public async create(data: ICreateStateDTO): Promise<State> {
    const currentDate = new Date();

    const state: State = {
      id: this.states.length + 1,
      idNav: randomUUID(),
      name: data.name,
      countryId: data.countryId,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };

    this.states.push(state);

    return state;
  }

  public async findByName(name: string): Promise<State | null> {
    return this.states.find((item) => item.name === name) || null;
  }

  public async findByIdNav(stateId: string): Promise<State | null> {
    const stateExists = this.states.find((item) => item.idNav === stateId);

    if (!stateExists) {
      return null;
    }

    const cities = await this.citiesRepository.findByStateId(stateExists.id);

    return Object.assign({ ...stateExists }, { cities });
  }

  public async findByCountryId(countryId: number): Promise<State[]> {
    return this.states.filter((item) => item.countryId === countryId);
  }

  public async findOrCreateByNameAndCountry(name: string, countryId: number): Promise<State> {
    const state = await this.findByName(name);

    if (state) {
      return state;
    }

    return this.create({ name, countryId });
  }

  public async list(): Promise<State[]> {
    return this.states;
  }
}
