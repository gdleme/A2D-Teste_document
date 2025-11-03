import { Inject, Injectable } from '@nestjs/common';
import type { IFindAllInstitutionsDTO } from '../../dtos';
import type { Institution } from '../../entities/Institution.entity';
import { type IInstitutionsRepository, IInstitutionsRepositoryToken } from '../../repositories/IInstitutions.repository';
import type { IFindAllInstitutionsService } from './IFindAllInstitutions.service';

@Injectable()
export class FindAllInstitutionsService implements IFindAllInstitutionsService {
  constructor(
    @Inject(IInstitutionsRepositoryToken)
    private readonly institutionsRepository: IInstitutionsRepository
  ) {}

  public async execute(
    findAllInstitutionsDTO: IFindAllInstitutionsDTO
  ): Promise<{ institutions: Institution[]; count: number }> {
    return this.institutionsRepository.findAll(findAllInstitutionsDTO);
  }
}
