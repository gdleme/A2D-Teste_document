import { randomInt, randomUUID } from 'crypto';
import type { ICreateInstitutionDTO, IFindAllInstitutionsDTO } from '../../dtos';
import type { Institution } from '../../entities/Institution.entity';
import type { IInstitutionsRepository } from '../IInstitutions.repository';

export class FakeInstitutionsRepository implements IInstitutionsRepository {
  private institutions: Institution[] = [];

  public async create(data: ICreateInstitutionDTO): Promise<Institution> {
    const institution = {
      id: randomInt(0, 20),
      idNav: randomUUID(),
      title: data.title,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.institutions.push(institution);

    return institution;
  }

  public async findById(id: string): Promise<Institution | null> {
    return this.institutions.find((item) => item.idNav === id) || null;
  }

  public async findByTitle(title: string): Promise<Institution | null> {
    return (
      this.institutions.find((item) =>
        item.title.toLocaleLowerCase().includes(title.toLocaleLowerCase())
      ) || null
    );
  }

  public async findAll(
    findAllInstitutionsDTO: IFindAllInstitutionsDTO
  ): Promise<{ institutions: Institution[]; count: number }> {
    const { page, per } = findAllInstitutionsDTO;
    const startIndex = (page - 1) * per;
    const endIndex = startIndex + per;

    const institutions = this.institutions.slice(startIndex, endIndex);
    const count = this.institutions.length;

    return { institutions, count };
  }
}
