import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateInstitutionDTO, IFindAllInstitutionsDTO } from '../../dtos';
import type { Institution } from '../../entities/Institution.entity';
import type { IInstitutionsRepository } from '../IInstitutions.repository';

@Injectable()
export class InstitutionsRepository implements IInstitutionsRepository {
  constructor(@Inject(PrismaService) private repository: PrismaService) {}

  public async create(data: ICreateInstitutionDTO): Promise<Institution> {
    return this.repository.institution.create({ data });
  }

  public async findById(id: string): Promise<Institution | null> {
    return this.repository.institution.findUnique({
      where: { idNav: id }
    });
  }

  public async findAll(
    findAllInstitutionsDTO: IFindAllInstitutionsDTO
  ): Promise<{ institutions: Institution[]; count: number }> {
    const { page, per, title } = findAllInstitutionsDTO;

    const skip = (page - 1) * per;

    const where: Record<string, unknown> = title
      ? { title: { contains: title, mode: 'insensitive' } }
      : {};

    const institutions = await this.repository.institution.findMany({
      where,
      skip,
      take: per,
      orderBy: { createdAt: 'desc' }
    });

    const count = await this.repository.institution.count({ where });

    return { institutions, count };
  }

  public async findByTitle(title: string): Promise<Institution | null> {
    return this.repository.institution.findFirst({
      where: { title: { contains: title, mode: 'insensitive' } }
    });
  }
}
