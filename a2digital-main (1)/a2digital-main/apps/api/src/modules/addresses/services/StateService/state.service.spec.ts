import { NotFoundException } from '@nestjs/common';
import type { City } from '../../entities/City.entity';
import type { Country } from '../../entities/Country.entity';
import type { State } from '../../entities/State.entity';
import { FakeCitiesRepository } from '../../repositories/CitiesRepository/fakes/FakeCities.repository';
import { FakeCountriesRepository } from '../../repositories/CountriesRepository/fakes/FakeCountries.repository';
import { FakeStatesRepository } from '../../repositories/StatesRepository/fakes/FakeStates.repository';
import { StateService } from './state.service';

describe('StateService', () => {
  let fakeCountriesRepository: FakeCountriesRepository;
  let fakeStatesRepository: FakeStatesRepository;
  let fakeCitiesRepository: FakeCitiesRepository;

  let country: Country;

  let state: State;
  let anotherState: State;

  let city: City;
  let anotherCity: City;

  let stateService: StateService;

  beforeAll(async () => {
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    fakeStatesRepository = new FakeStatesRepository(fakeCitiesRepository);
    fakeCountriesRepository = new FakeCountriesRepository(fakeStatesRepository);

    stateService = new StateService(fakeStatesRepository);

    country = await fakeCountriesRepository.create({
      name: 'any_country'
    });

    state = await fakeStatesRepository.create({
      name: 'any_state',
      countryId: country.id
    });
    anotherState = await fakeStatesRepository.create({
      name: 'another_state',
      countryId: country.id
    });

    city = await fakeCitiesRepository.create({
      name: 'any_city',
      stateId: state.id
    });
    anotherCity = await fakeCitiesRepository.create({
      name: 'another_city',
      stateId: anotherState.id
    });
  });

  describe('findByStateId', () => {
    it('should be able to list all cities in the state with given id', async () => {
      const stateWithCities = await stateService.findByStateId(state.idNav);

      expect(stateWithCities).toStrictEqual(
        expect.objectContaining({
          idNav: state.idNav,
          name: state.name,
          countryId: state.countryId,
          cities: expect.arrayContaining([
            expect.objectContaining({
              idNav: city.idNav,
              name: city.name
            }),
            expect.not.objectContaining({
              idNav: anotherCity.idNav,
              name: anotherCity.name
            })
          ])
        })
      );
    });

    it('should not be able to list the cities of a non-existing state', async () => {
      expect.assertions(2);

      try {
        await stateService.findByStateId('non-existing-state');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'State with id = non-existing-state not found');
      }
    });
  });

  describe('listAll', () => {
    it('should be able to list all states', async () => {
      const states = await stateService.listAll();

      expect(states).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            idNav: state.idNav,
            name: state.name
          })
        ])
      );
    });
  });
});
