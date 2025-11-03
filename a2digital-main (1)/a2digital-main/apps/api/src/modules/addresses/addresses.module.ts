import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CityFormatter, CountryFormatter, StateFormatter } from './helpers';
import { CityController, CountryController, StateController } from './http';
import { CitiesRepository } from './repositories/CitiesRepository/implementations/Cities.repository';
import { CountriesRepository } from './repositories/CountriesRepository/implementations/Countries.repository';
import { StatesRepository } from './repositories/StatesRepository/implementations/States.repository';
import { CityService, CountryService, StateService } from './services';

@Module({
  controllers: [CountryController, StateController, CityController],
  providers: [
    PrismaService,
    CountryService,
    CountryFormatter,
    StateService,
    StateFormatter,
    CityService,
    CityFormatter,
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
