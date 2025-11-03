import { randomUUID } from 'crypto';
import { NotFoundException } from '@nestjs/common';
import type { License } from '../../entities/License.entity';
import type { ILicensesRepository } from '../../repositories/LicensesRepository/ILicensesRepository';
import { FakeLicensesRepository } from '../../repositories/LicensesRepository/fake/FakeLicensesRepository';
import { DeleteLicenseService } from './DeleteLicense.service';
import type { IDeleteLicenseService } from './IDeleteLicense.service';

describe('DeleteLicenseService', () => {
  let fakeLicensesRepository: ILicensesRepository;
  let deleteLicenseService: IDeleteLicenseService;
  let license: License;

  beforeEach(async () => {
    fakeLicensesRepository = new FakeLicensesRepository();
    deleteLicenseService = new DeleteLicenseService(fakeLicensesRepository);

    await fakeLicensesRepository.create({
      title: 'Create License',
      institutionId: 1,
      phase: 'Create Phase',
      daysBeforeNotification: [180]
    });

    const { licenses } = await fakeLicensesRepository.findAll({ page: 1, per: 10 });

    license = licenses[0];
  });

  it('should delete the license if it exists', async () => {
    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(license);
    fakeLicensesRepository.delete = jest.fn();

    await expect(deleteLicenseService.execute(license.idNav)).resolves.toBeUndefined();

    expect(fakeLicensesRepository.findById).toHaveBeenCalledWith(license.idNav);
    expect(fakeLicensesRepository.delete).toHaveBeenCalledWith(license.id);
  });

  it('should throw NotFoundException if the license does not exist', async () => {
    const LICENSE_ID = randomUUID();

    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(deleteLicenseService.execute(LICENSE_ID)).rejects.toThrow(
      new NotFoundException(`License with id = ${LICENSE_ID} not found`)
    );

    expect(fakeLicensesRepository.findById).toHaveBeenCalledWith(LICENSE_ID);
  });
});
