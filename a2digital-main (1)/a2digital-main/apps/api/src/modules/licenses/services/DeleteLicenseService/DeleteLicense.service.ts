import {
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';

import { type ILicensesRepository, ILicensesRepositoryToken } from '../../repositories/LicensesRepository/ILicensesRepository';
import type { IDeleteLicenseService } from './IDeleteLicense.service';

@Injectable()
export class DeleteLicenseService implements IDeleteLicenseService {
  constructor(
    @Inject(ILicensesRepositoryToken)
    private readonly licensesRepository: ILicensesRepository
  ) {}

  public async execute(id: string): Promise<void> {
    const license = await this.licensesRepository.findById(id);

    if (!license) {
      throw new NotFoundException(`License with id = ${id} not found`);
    }

    await this.licensesRepository.delete(license.id);
  }
}
