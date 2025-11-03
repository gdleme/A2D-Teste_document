import {
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import type { License } from '../../entities/License.entity';
import { type ILicensesRepository, ILicensesRepositoryToken } from '../../repositories/LicensesRepository/ILicensesRepository';
import type { IFindLicenseByIdService } from './IFindLicenseById.service';

@Injectable()
export class FindLicenseByIdService implements IFindLicenseByIdService {
  constructor(
    @Inject(ILicensesRepositoryToken)
    private readonly licensesRepository: ILicensesRepository
  ) {}

  public async execute(id: string): Promise<License> {
    const license = await this.licensesRepository.findById(id);

    if (!license) {
      throw new NotFoundException(`License with id = ${id} not found`);
    }

    return license;
  }
}
