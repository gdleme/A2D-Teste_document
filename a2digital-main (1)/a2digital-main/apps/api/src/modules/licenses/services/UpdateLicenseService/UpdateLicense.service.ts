import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { type IInstitutionsRepository, IInstitutionsRepositoryToken } from 'src/modules/institutions/repositories/IInstitutions.repository';
import { type ILicensesRepository, ILicensesRepositoryToken } from '../../repositories/LicensesRepository/ILicensesRepository';
import type { IUpdateLicenseService } from './IUpdateLicense.service';

@Injectable()
export class UpdateLicenseService implements IUpdateLicenseService {
  constructor(
    @Inject(ILicensesRepositoryToken)
    private readonly licensesRepository: ILicensesRepository,

    @Inject(IInstitutionsRepositoryToken)
    private readonly institutionsRepository: IInstitutionsRepository
  ) {}

  public async execute(updateLicenseDTO: IUpdateLicenseService.Params): Promise<void> {
    const { id,daysBeforeNotification,institution,phase,title } = updateLicenseDTO;

    const license = await this.licensesRepository.findById(id);

    if (!license) {
      throw new NotFoundException(`License with id = ${id} not found`);
    }

    if (institution) {
      let institutionEntity = institution.id ? await this.institutionsRepository.findById(institution.id) : await this.institutionsRepository.findByTitle(institution.title);

      if (!institutionEntity && institution.title) {
        institutionEntity = await this.institutionsRepository.create({ title: institution.title });
      } else if (!institutionEntity) {
        throw new NotFoundException(`Institution with id = ${institution.id} not found`);
      }

      license.institutionId = institutionEntity.id;
    }

    if (title && license.title !== title) {
      const licenseExists = await this.licensesRepository.findByTitle(title);

      if (licenseExists) {
        throw new ConflictException(`License with title = ${title} already exists`);
      }
    }

    await this.licensesRepository.update({
      id: license.idNav,
      title: title ?? license.title,
      phase: phase ?? license.phase,
      institutionId: license.institutionId,
      daysBeforeNotification: daysBeforeNotification ?? license.daysBeforeNotification
    });
  }
}
