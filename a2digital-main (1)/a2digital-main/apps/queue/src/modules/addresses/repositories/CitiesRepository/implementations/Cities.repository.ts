import { Inject, Injectable } from '@nestjs/common';
import type { ICreateCityDTO } from 'src/modules/addresses/dtos';
import type { City } from 'src/modules/addresses/entities/City.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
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

  public async findById(id: number): Promise<City | null> {
    return this.repository.city.findUnique({ where: { id } }) || null;
  }
}
