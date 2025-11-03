import type { ILicensesRepository } from '../../repositories/LicensesRepository/ILicensesRepository';
import { FakeLicensesRepository } from '../../repositories/LicensesRepository/fake/FakeLicensesRepository';

import { FindAllLicensesService } from './FindAllLicenses.service';
import type { IFindAllLicensesService } from './IFindAllLicenses.service';

describe('FindAllLicensesService', () => {
  let fakeLicensesRepository: ILicensesRepository;
  let findAllLicensesService: IFindAllLicensesService;

  beforeEach(async () => {
    fakeLicensesRepository = new FakeLicensesRepository();
    findAllLicensesService = new FindAllLicensesService(fakeLicensesRepository);

    await Promise.all([
      fakeLicensesRepository.create({
        title: 'Create License 1',
        phase: 'Create Phase 1',
        institutionId: 1,
        daysBeforeNotification: [ 180 ]
      }),
      fakeLicensesRepository.create({
        title: 'Create License
        phase: 'Create Phase 2',
        institutionId: 2,
        daysBeforeNotification: [ 300 ]
      })
    ]);
  });

  it('should be possible to find all licenses', async () => {
    const { licenses, count } = await findAllLicensesService.execute({ page: 1, per: 10 });

    expect(count).toEqual(2);
    expect(licenses[0].title).toBe('Create License
    expect(licenses[1].title).toBe('Create License
  });

  it('should be possible to find all licenses by title', async () => {
    const { licenses, count } = await findAllLicensesService.execute({
      page: 1,
      per: 10,
      title: 'Create License
    });

    expect(count).toEqual(2);
    expect(licenses[0].title).toBe('Create License
  });
});
