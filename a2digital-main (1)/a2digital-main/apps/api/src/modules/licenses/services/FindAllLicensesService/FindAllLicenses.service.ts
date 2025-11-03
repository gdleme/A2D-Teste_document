import { Inject, Injectable } from '@nestjs/common';
import type { IFindAllLicensesDTO } from '../../dtos/IFindAllLicenses.dto';
import type { License } from '../../entities/License.entity';
import { type ILicensesRepository, ILicensesRepositoryToken } from '../../repositories/LicensesRepository/ILicensesRepository';
import type { IFindAllLicensesService } from './IFindAllLicenses.service';

@Injectable()
export class FindAllLicensesService implements IFindAllLicensesService {
  constructor(
    @Inject(ILicensesRepositoryToken)
    private readonly licensesRepository: ILicensesRepository
  ) {}

  public async execute(
    findAllLicensesDTO: IFindAllLicensesDTO
  ): Promise<{ licenses: License[]; count: number }> {
    return this.licensesRepository.findAll(findAllLicensesDTO);
  }
}
