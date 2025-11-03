import { Inject, Injectable } from '@nestjs/common';
import type { Institution } from 'src/modules/institutions/entities/Institution.entity';
import type { IInstitutionsRepository } from 'src/modules/institutions/repositories/IInstitutions.repository';

@Injectable()
export class InstitutionNetOfficeService {
  constructor(
    @Inject('IInstitutionsRepository')
    private institutionsRepository: IInstitutionsRepository
  ) {}

  async createInstitution(title: string): Promise<Institution> {
    return this.institutionsRepository.create({ title });
  }

  async updateInstitution(title: string, institutionId: string): Promise<Institution> {
    return this.institutionsRepository.update(institutionId, { title });
  }
}
