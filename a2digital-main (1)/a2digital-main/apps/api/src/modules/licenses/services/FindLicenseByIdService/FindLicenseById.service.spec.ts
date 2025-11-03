import { randomUUID } from 'crypto';
import { NotFoundException } from '@nestjs/common';
import type { ILicensesRepository } from '../../repositories/LicensesRepository/ILicensesRepository';
import { FakeLicensesRepository } from '../../repositories/LicensesRepository/fake/FakeLicensesRepository';
import { FindLicenseByIdService } from './FindLicenseById.service';
import type { IFindLicenseByIdService } from './IFindLicenseById.service';

describe('FindLicenseByIdService', () => {
  let fakeLicensesRepository: ILicensesRepository;
  let findLicenseByIdService: IFindLicenseByIdService;

  beforeEach(async () => {
    fakeLicensesRepository = new FakeLicensesRepository();
    findLicenseByIdService = new FindLicenseByIdService(fakeLicensesRepository);
  });

  it('should throw NotFoundException if the license does not exist', async () => {
    const LICENSE_ID = randomUUID();

    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(findLicenseByIdService.execute(LICENSE_ID)).rejects.toThrow(
      new NotFoundException(`License with id = ${LICENSE_ID} not found`)
    );

    expect(fakeLicensesRepository.findById).toHaveBeenCalledWith(LICENSE_ID);
  });

  it('should be possible to search for the license by id', async () => {
    await fakeLicensesRepository.create({
      title: 'Create License',
      institutionId: 1,
      phase: 'Create Phase',
      daysBeforeNotification: [180]
    });

    const { licenses } = await fakeLicensesRepository.findAll({ page: 1, per: 10 });

    fakeLicensesRepository.findById = jest.fn().mockResolvedValue(licenses[0]);

    const license = await findLicenseByIdService.execute(licenses[0].idNav);

    expect(license).toBe(licenses[0]);
  });
});
