import { Inject, Injectable } from '@nestjs/common';
import type { ICreateStateDTO } from 'src/modules/addresses/dtos';
import type { State } from 'src/modules/addresses/entities/State.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { formatRegexAccents } from 'src/shared/utils/string.utils';
import type { IStatesRepository } from '../IStates.repository';

@Injectable()
export class StatesRepository implements IStatesRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: ICreateStateDTO): Promise<State> {
    return this.repository.state.create({ data });
  }

  public async findByName(name: string): Promise<State | null> {
    return this.repository.state.findFirst({
      where: { name: { contains: name, mode: 'insensitive' } }
    });
  }

  public async findByNameAndCountry(name: string, countryId: number): Promise<State | null> {
    return this.repository.state.findFirst({
      where: { name: { contains: name, mode: 'insensitive' }, countryId: countryId }
    });
  }

  public async findByIdNav(stateId: string): Promise<State | null> {
    return this.repository.state.findUnique({
      where: {
        idNav: stateId
      },
      include: {
        cities: true
      }
    });
  }

  public async findByCountryId(countryId: number): Promise<State[]> {
    return this.repository.state.findMany({
      where: {
        countryId
      }
    });
  }

  public async list(): Promise<State[]> {
    return this.repository.state.findMany({ orderBy: { name: 'asc' } });
  }

  public async findOrCreateByNameAndCountry(name: string, countryId: number): Promise<State> {
    const stateName = formatRegexAccents(name).toLocaleUpperCase();

    const state = await this.findByNameAndCountry(stateName, countryId);

    if (state) {
      return state;
    }

    return this.create({ name: stateName, countryId });
  }
}
