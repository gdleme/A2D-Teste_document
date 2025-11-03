import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { type IInstitutionsRepository, IInstitutionsRepositoryToken } from 'src/modules/institutions/repositories/IInstitutions.repository';

import { type ILicensesRepository, ILicensesRepositoryToken } from '../../repositories/LicensesRepository/ILicensesRepository';
import type { ICreateLicenseService } from './ICreateLicense.service';

@Injectable()
export class CreateLicenseService implements ICreateLicenseService {
  constructor(
    @Inject(ILicensesRepositoryToken)
    private readonly licensesRepository: ILicensesRepository,

    @Inject(IInstitutionsRepositoryToken)
    private readonly institutionsRepository: IInstitutionsRepository
  ) {}

  public async execute(createLicenseDTO: ICreateLicenseService.Params): Promise<void> {
    const { institution, title, daysBeforeNotification, phase } = createLicenseDTO;

    let institutionEntity = institution.id ? await this.institutionsRepository.findById(institution.id) : await this.institutionsRepository.findByTitle(institution.title);

    if (!institutionEntity && institution.title) {
      institutionEntity = await this.institutionsRepository.create({ title: institution.title });
    } else if (!institutionEntity) {
      throw new NotFoundException(`Institution with id = ${institution.id} not found`);
    }

    const license = await this.licensesRepository.findByTitle(title);

    if (license) {
      throw new ConflictException(`License with title = ${title} already exists`);
    }

    return this.licensesRepository.create({ title, daysBeforeNotification, phase, institutionId: institutionEntity.id });
  }
}
