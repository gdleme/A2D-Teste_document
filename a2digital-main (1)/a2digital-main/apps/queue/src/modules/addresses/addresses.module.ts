import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CitiesRepository } from './repositories/CitiesRepository/implementations/Cities.repository';
import { CountriesRepository } from './repositories/CountriesRepository/implementations/Countries.repository';
import { StatesRepository } from './repositories/StatesRepository/implementations/States.repository';

@Module({
  controllers: [],
  providers: [
    PrismaService,
    {
      provide: 'ICitiesRepository',
      useClass: CitiesRepository
    },
    {
      provide: 'IStatesRepository',
      useClass: StatesRepository
    },
    {
      provide: 'ICountriesRepository',
      useClass: CountriesRepository
    }
  ],
  exports: ['ICitiesRepository', 'IStatesRepository', 'ICountriesRepository']
})
export class AddressesModule {}
