import type { City } from '../../entities/City.entity';
import { FakeCitiesRepository } from '../../repositories/CitiesRepository/fakes/FakeCities.repository';
import { FakeStatesRepository } from '../../repositories/StatesRepository/fakes/FakeStates.repository';
import { CityService } from './city.service';

describe('CityService', () => {
  let fakeCitiesRepository: FakeCitiesRepository;
  let fakeStatesRepository: FakeStatesRepository;

  let city: City;

  let cityService: CityService;

  beforeAll(async () => {
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    fakeStatesRepository = new FakeStatesRepository(fakeCitiesRepository);

    cityService = new CityService(fakeCitiesRepository);

    city = await fakeCitiesRepository.create({
      name: 'any_city',
      stateId: 1
    });
  });

  describe('findAll', () => {
    it('should be able to return all cities', async () => {
      const cities = await cityService.findAll();

      expect(cities).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            idNav: city.idNav,
            name: city.name
          })
        ])
      );
    });
  });
});
