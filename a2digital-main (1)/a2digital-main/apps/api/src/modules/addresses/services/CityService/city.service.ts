import { Inject, Injectable } from '@nestjs/common';
import type { City } from '../../entities/City.entity';
import type { ICitiesRepository } from '../../repositories/CitiesRepository/ICities.repository';

@Injectable()
export class CityService {
  constructor(
    @Inject('ICitiesRepository')
    private readonly citiesRepository: ICitiesRepository
  ) {}

  public async findAll(): Promise<Pick<City, 'idNav' | 'name'>[]> {
    return this.citiesRepository.findAll();
  }
}
