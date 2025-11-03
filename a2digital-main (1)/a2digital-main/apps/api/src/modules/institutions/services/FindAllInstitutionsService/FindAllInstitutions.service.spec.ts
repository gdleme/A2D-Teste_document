import type { IInstitutionsRepository } from '../../repositories/IInstitutions.repository';
import { FakeInstitutionsRepository } from '../../repositories/fakes/FakeInstitutions.repository';
import { FindAllInstitutionsService } from './FindAllInstitutions.service';

import type { IFindAllInstitutionsService } from './IFindAllInstitutions.service';

describe('FindAllInstitutionsService', () => {
  let fakeInstitutionsRepository: IInstitutionsRepository;
  let findAllInstitutionsService: IFindAllInstitutionsService;

  beforeEach(async () => {
    fakeInstitutionsRepository = new FakeInstitutionsRepository();
    findAllInstitutionsService = new FindAllInstitutionsService(fakeInstitutionsRepository);

    await Promise.all([
      fakeInstitutionsRepository.create({
        title: 'Create Institution 1'
      }),
      fakeInstitutionsRepository.create({
        title: 'Create Institution 2'
      })
    ]);
  });

  it('should be possible to find all institutions', async () => {
    const { institutions, count } = await findAllInstitutionsService.execute({ page: 1, per: 10 });

    expect(count).toEqual(2);
    expect(institutions[0].title).toBe('Create Institution 1');
    expect(institutions[1].title).toBe('Create Institution 2');
  });

  it('should be possible to find all institutions by title', async () => {
    const { institutions, count } = await findAllInstitutionsService.execute({
      page: 1,
      per: 10,
      title: 'Create Institution 2'
    });

    expect(count).toEqual(2);
    expect(institutions[1].title).toBe('Create Institution 2');
  });
});
