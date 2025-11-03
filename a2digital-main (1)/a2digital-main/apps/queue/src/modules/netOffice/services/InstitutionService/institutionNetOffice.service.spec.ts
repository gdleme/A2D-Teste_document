import type { ICreateInstitutionDTO } from 'src/modules/institutions/dtos';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import { InstitutionNetOfficeService } from './institutionNetOffice.service';

const title = 'any_institution_title';

describe('InstitutionNetOfficeService', () => {
  let fakeInstitutionsRepository: FakeInstitutionsRepository;

  let institutionNetOfficeService: InstitutionNetOfficeService;

  beforeEach(async () => {
    fakeInstitutionsRepository = new FakeInstitutionsRepository();
    institutionNetOfficeService = new InstitutionNetOfficeService(fakeInstitutionsRepository);
  });

  describe('createInstitution', () => {
    it('should create a institution successfully', async () => {
      const institution = await institutionNetOfficeService.createInstitution(title);

      expect(institution).toStrictEqual(
        expect.objectContaining({
          title: title
        })
      );
    });
  });

  describe('updateInstitution', () => {
    it('should update a institution successfully', async () => {
      const existingInstitutionData: ICreateInstitutionDTO = {
        title: 'existing_intitution_title'
      };

      const existingInstitution = await fakeInstitutionsRepository.create(existingInstitutionData);

      const updatedInstitution = await institutionNetOfficeService.updateInstitution(
        title,
        existingInstitution.idNav
      );

      expect(updatedInstitution).toStrictEqual(
        expect.objectContaining({
          title: title
        })
      );
    });
  });
});
