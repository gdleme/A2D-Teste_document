import { NotFoundException } from '@nestjs/common';
import type { Country } from '../../entities/Country.entity';
import type { State } from '../../entities/State.entity';
import { FakeCitiesRepository } from '../../repositories/CitiesRepository/fakes/FakeCities.repository';
import { FakeCountriesRepository } from '../../repositories/CountriesRepository/fakes/FakeCountries.repository';
import { FakeStatesRepository } from '../../repositories/StatesRepository/fakes/FakeStates.repository';
import { CountryService } from './country.service';

describe('CountryService', () => {
  let fakeCitiesRepository: FakeCitiesRepository;
  let fakeStatesRepository: FakeStatesRepository;
  let fakeCountriesRepository: FakeCountriesRepository;

  let country: Country;
  let brasilCountry: Country;
  let state: State;
  let brasilState: State;

  let countryService: CountryService;

  beforeAll(async () => {
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    fakeStatesRepository = new FakeStatesRepository(fakeCitiesRepository);
    fakeCountriesRepository = new FakeCountriesRepository(fakeStatesRepository);

    countryService = new CountryService(fakeCountriesRepository);

    country = await fakeCountriesRepository.create({
      name: 'any_country'
    });
    brasilCountry = await fakeCountriesRepository.create({
      name: 'Brasil'
    });

    state = await fakeStatesRepository.create({
      name: 'any_state',
      countryId: country.id
    });
    brasilState = await fakeStatesRepository.create({
      name: 'brasil_state',
      countryId: brasilCountry.id
    });
  });

  describe('findAll', () => {
    it('should be able to list all countries', async () => {
      const countries = await countryService.findAll();

      expect(countries).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            idNav: country.idNav,
            name: country.name
          }),
          expect.objectContaining({
            idNav: brasilCountry.idNav,
            name: brasilCountry.name
          })
        ])
      );
    });
  });

  describe('findByCountryId', () => {
    it('should be able to list all states in the country with given id', async () => {
      const countryWithStates = await countryService.findByCountryId(country.idNav);

      expect(countryWithStates).toStrictEqual(
        expect.objectContaining({
          idNav: country.idNav,
          name: country.name,
          states: expect.arrayContaining([
            expect.objectContaining({
              idNav: state.idNav,
              name: state.name
            }),
            expect.not.objectContaining({
              idNav: brasilState.idNav,
              name: brasilState.name
            })
          ])
        })
      );
    });

    it('should be able to list all states in the country with name Brazil', async () => {
      const countryWithStates = await countryService.findByCountryId('brasil');

      expect(countryWithStates).toStrictEqual(
        expect.objectContaining({
          idNav: brasilCountry.idNav,
          name: brasilCountry.name,
          states: expect.arrayContaining([
            expect.objectContaining({
              idNav: brasilState.idNav,
              name: brasilState.name
            }),
            expect.not.objectContaining({
              idNav: state.idNav,
              name: state.name
            })
          ])
        })
      );
    });

    it('should not be able to list the states of a non-existing country', async () => {
      expect.assertions(2);

      try {
        await countryService.findByCountryId('non-existing-state');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'Country with id = non-existing-state not found');
      }
    });
  });
});
