import { randomUUID } from 'crypto';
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

  public async findById(id: number): Promise<State | null> {
    return this.states.find((item) => item.id === id) || null;
  }
}
