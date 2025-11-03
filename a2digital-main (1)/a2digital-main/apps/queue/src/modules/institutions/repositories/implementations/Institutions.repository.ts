import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateInstitutionDTO, IUpdateInstitutionDTO } from '../../dtos';
import type { Institution } from '../../entities/Institution.entity';
import type { IInstitutionsRepository } from '../IInstitutions.repository';

@Injectable()
export class InstitutionsRepository implements IInstitutionsRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: ICreateInstitutionDTO): Promise<Institution> {
    return this.repository.institution.create({ data });
  }

  public async findByTitle(title: string): Promise<Institution | null> {
    return this.repository.institution.findFirst({
      where: { title }
    });
  }

  public async findById(id: number): Promise<Institution | null> {
    return this.repository.institution.findUnique({
      where: { id }
    });
  }

  public async update(institutionId: string, data: IUpdateInstitutionDTO): Promise<Institution> {
    return this.repository.institution.update({
      where: { idNav: institutionId },
      data
    });
  }

  public async findOrCreateInstitutionByTitle(title: string): Promise<Institution> {
    const institution = await this.findByTitle(title);

    if (institution) {
      return institution;
    }

    return await this.create({ title });
  }
}
