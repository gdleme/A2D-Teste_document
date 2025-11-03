/* eslint-disable @typescript-eslint/no-explicit-any */
import { randomInt } from 'crypto';
import type { ICreateInstitutionDTO, IUpdateInstitutionDTO } from '../../dtos';
import type { Institution } from '../../entities/Institution.entity';
import type { IInstitutionsRepository } from '../IInstitutions.repository';

export class FakeInstitutionsRepository implements IInstitutionsRepository {
  private institutions: Institution[] = [];

  constructor() {}

  public async create(data: ICreateInstitutionDTO): Promise<Institution> {
    const institution = {
      id: randomInt(0, 20),
      idNav: randomInt(0, 20).toString(),
      title: data.title,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.institutions.push(institution);

    return institution;
  }

  public async findByTitle(title: string): Promise<Institution | null> {
    return this.institutions.find((item) => item.title === title) || null;
  }

  public async findById(id: number): Promise<Institution | null> {
    return this.institutions.find((item) => item.id === id) || null;
  }

  public async update(institutionId: string, data: IUpdateInstitutionDTO): Promise<Institution> {
    const findIndex = this.institutions.findIndex(
      (findInstitution) => findInstitution.idNav === institutionId
    );

    if (findIndex < 0) {
      return null;
    }

    this.institutions[findIndex] = Object.assign(this.institutions[findIndex], data);

    return this.institutions[findIndex];
  }

  public async findOrCreateInstitutionByTitle(title: string): Promise<Institution> {
    const institution = await this.institutions.find((item) => item.title === title);

    if (institution) {
      return institution;
    }

    return await Object.assign(this.create({ title }));
  }
}
