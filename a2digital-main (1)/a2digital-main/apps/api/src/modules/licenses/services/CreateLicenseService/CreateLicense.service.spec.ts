import { randomUUID } from 'crypto';
import { ConflictException, NotFoundException } from '@nestjs/common';
import type { IInstitutionsRepository } from 'src/modules/institutions/repositories/IInstitutions.repository';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import type { ILicensesRepository } from '../../repositories/LicensesRepository/ILicensesRepository';
import { FakeLicensesRepository } from '../../repositories/LicensesRepository/fake/FakeLicensesRepository';
import { CreateLicenseService } from './CreateLicense.service';
import type { ICreateLicenseService } from './ICreateLicense.service';

describe('CreateLicenseService', () => {
  let fakeLicensesRepository: ILicensesRepository;
  let fakeInstitutionsRepository: IInstitutionsRepository;

  let createLicenseService: ICreateLicenseService;

  beforeEach(() => {
    fakeLicensesRepository = new FakeLicensesRepository();
    fakeInstitutionsRepository = new FakeInstitutionsRepository();

    createLicenseService = new CreateLicenseService(fakeLicensesRepository, fakeInstitutionsRepository);
  });

  it('should be possible to register a new License with the institution ID', async () => {
    const INSTITUTION_ID = randomUUID();

    const createLicense = {
      title: 'Create License',
      phase: 'Create Phase',
      daysBeforeNotification: [ 180 ],
      institution: { id: INSTITUTION_ID }
    };

    fakeInstitutionsRepository.findById = jest.fn().mockResolvedValue({});

    fakeLicensesRepository.findById = jest.fn();

    await createLicenseService.execute(createLicense);

    const license = await fakeLicensesRepository.findByTitle(createLicense.title);

    expect(license).toBeDefined();
    expect(license.title).toEqual(createLicense.title);
    expect(fakeInstitutionsRepository.findById).toHaveBeenCalledWith(INSTITUTION_ID);
  });

  it('should be possible to register a new License with the institution title', async () => {
    const createLicense = {
      title: 'Create License
      phase: 'Create Phase',
      daysBeforeNotification: [ 180 ],
      institution: { title: 'Create Institution' }
    };

    fakeInstitutionsRepository.create = jest.fn().mockResolvedValue({});

    fakeLicensesRepository.findById = jest.fn();

    await createLicenseService.execute(createLicense);

    const license = await fakeLicensesRepository.findByTitle(createLicense.title);

    expect(license).toBeDefined();
    expect(license.title).toEqual(createLicense.title);
    expect(fakeInstitutionsRepository.create).toHaveBeenCalledWith({ title: createLicense.institution.title });
  });

  it('should throw NotFoundException if institution does not exist', async () => {
    const createLicense = {
      title: 'Create License',
      phase: 'Create Phase',
      institution: { id: randomUUID() },
      daysBeforeNotification: [ 180 ]
    };

    await expect(createLicenseService.execute(createLicense)).rejects.toThrow(
      new NotFoundException(`Institution with id = ${createLicense.institution.id} not found`)
    );
  });

  it('should throw ConflictException if License with the same title exists', async () => {
    const INSTITUTION_ID = randomUUID();

    const createLicense = {
      title: 'Create License',
      phase: 'Create Phase',
      institution: { id: INSTITUTION_ID },
      daysBeforeNotification: [ 180 ]
    };

    await fakeLicensesRepository.create({
      title: 'Create License',
      institutionId: 1,
      phase: 'Create Phase',
      daysBeforeNotification: [ 180 ]
    });

    fakeInstitutionsRepository.findById = jest.fn().mockResolvedValue({});
    fakeLicensesRepository.findByTitle = jest.fn().mockResolvedValue(createLicense);

    await expect(createLicenseService.execute(createLicense)).rejects.toThrow(
      new ConflictException(`License with title = ${createLicense.title} already exists`)
    );
    expect(fakeLicensesRepository.findByTitle).toHaveBeenCalledWith(createLicense.title);
    expect(fakeInstitutionsRepository.findById).toHaveBeenCalledWith(INSTITUTION_ID);
  });

  it('should create institution if it does not exist and title is provided', async () => {
    const createLicense = {
      title: 'New License',
      phase: 'New Phase',
      institution: { title: 'New Institution' },
      daysBeforeNotification: [ 90 ]
    };

    fakeInstitutionsRepository.findByTitle = jest.fn().mockResolvedValue(null);
    fakeInstitutionsRepository.create = jest.fn().mockResolvedValue({ id: 'new-institution-id' });
    fakeLicensesRepository.create = jest.fn();

    await createLicenseService.execute(createLicense);

    expect(fakeInstitutionsRepository.create).toHaveBeenCalledWith({ title: 'New Institution' });
    expect(fakeLicensesRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({ institutionId: 'new-institution-id' })
    );
  });
});
