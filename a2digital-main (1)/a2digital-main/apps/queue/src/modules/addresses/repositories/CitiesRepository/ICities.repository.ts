import type { ICreateCityDTO } from '../../dtos';
import type { City } from '../../entities/City.entity';

export interface ICitiesRepository {
  create(data: ICreateCityDTO): Promise<City>;
  findById(id: number): Promise<City | null>;
}
