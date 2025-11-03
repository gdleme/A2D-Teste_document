import { randomUUID } from 'crypto';
import { ConflictException, NotFoundException } from '@nestjs/common';
import type { IInstitutionsRepository } from 'src/modules/institutions/repositories/IInstitutions.repository';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import type { License } from '../../entities/License.entity';
import type { ILicensesRepository } from '../../repositories/LicensesRepository/ILicensesRepository';
import { FakeLicensesRepository } from '../../repositories/LicensesRepository/fake/FakeLicensesRepository';
import type { IUpdateLicenseService } from './IUpdateLicense.service';
import { UpdateLicenseService } from './UpdateLicense.service';

describe('UpdateLicenseService', () => {
  let fakeLicensesRepository: ILicensesRepository;
  let fakeInstitutionsRepository: IInstitutionsRepository;

  let updateLicenseService: IUpdateLicenseService;
  let license: License;

  beforeEach(async () => {
    fakeLicensesRepository = new FakeLicensesRepository();
    fakeInstitutionsRepository = new FakeInstitutionsRepository();

    updateLicenseService = new UpdateLicenseService(
      fakeLicensesRepository,
      fakeInstitutionsRepository
    );

    await Promise.all([
      fakeLicensesRepository.create({
        title: 'Create License',
        institutionId: 1,
        phase: 'Create Phase 1',
        daysBeforeNotification: [180]
      }),
      fakeLicensesRepository.create({
        title: 'Create License 2',
        phase: 'Create Phase 2',
        institutionId: 1,
        daysBeforeNotification: [180]
      })
    ]);

    const { licenses } = await fakeLicensesRepository.findAll({ page: 1, per: 10 });

    license = licenses[0];
  });

  it('should update the license if it exists', async () => {
    const updatedData = { title: 'Updated License 1', phase: 'Update Phase 1' };

    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(license);
    fakeLicensesRepository.update = jest.fn();

    await expect(
      updateLicenseService.execute({ id: license.idNav, ...updatedData })
    ).resolves.toBeUndefined();

    expect(fakeLicensesRepository.findById).toHaveBeenCalledWith(license.idNav);
    expect(fakeLicensesRepository.update).toHaveBeenCalledWith({
      id: license.idNav,
      title: updatedData.title,
      phase: updatedData.phase,
      institutionId: license.institutionId,
      daysBeforeNotification: license.daysBeforeNotification
    });
  });

  it('should update the license if it exists', async () => {
    const updatedData = {
      title: 'Updated License 2',
      phase: 'Update Phase 2',
      institution: { title: 'Update Institution 1' }
    };

    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(license);
    fakeLicensesRepository.update = jest.fn();

    await expect(
      updateLicenseService.execute({ id: license.idNav, ...updatedData })
    ).resolves.toBeUndefined();

    expect(fakeLicensesRepository.findById).toHaveBeenCalledWith(license.idNav);
    expect(fakeLicensesRepository.update).toHaveBeenCalledWith({
      id: license.idNav,
      title: updatedData.title,
      phase: updatedData.phase,
      institutionId: license.institutionId,
      daysBeforeNotification: license.daysBeforeNotification
    });
  });

  it('should throw NotFoundException if the license does not exist', async () => {
    const LICENSE_ID = randomUUID();

    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(updateLicenseService.execute({ id: LICENSE_ID })).rejects.toThrow(
      new NotFoundException(`License with id = ${LICENSE_ID} not found`)
    );

    expect(fakeLicensesRepository.findById).toHaveBeenCalledWith(LICENSE_ID);
  });

  it('should throw NotFoundException if institution does not exist', async () => {
    const data = {
      id: license.idNav,
      institution: { id: randomUUID() }
    };

    await expect(updateLicenseService.execute(data)).rejects.toThrow(
      new NotFoundException(`Institution with id = ${data.institution.id} not found`)
    );
  });

  it('should throw ConflictException if license with the same title exists', async () => {
    const data = {
      id: license.idNav,
      title: 'Create License 2'
    };

    await expect(updateLicenseService.execute(data)).rejects.toThrow(
      new ConflictException(`License with title = ${data.title} already exists`)
    );
  });
});
