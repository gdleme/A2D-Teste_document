import type { ICreateCityDTO } from '../../dtos';
import type { City } from '../../entities/City.entity';

export interface ICitiesRepository {
  create(data: ICreateCityDTO): Promise<City>;
  findByName(name: string): Promise<City | null>;
  findByStateId(stateId: number): Promise<City[]>;
  findByIdNav(cityId: string): Promise<City | null>;
  findOrCreateByNameAndState(name: string, stateId: number): Promise<City | null>;
  findAll(): Promise<Pick<City, 'idNav' | 'name'>[]>;
  findOrCreateCityAndStateByName(
    cityName: string,
    stateName: string,
    countryId: number
  ): Promise<City>;
  findByNameAndState(name: string, statedId: number): Promise<City | null>;
}
