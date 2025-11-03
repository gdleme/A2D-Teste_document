import type { ICreateInstitutionDTO, IFindAllInstitutionsDTO } from '../dtos';
import type { Institution } from '../entities/Institution.entity';

export const IInstitutionsRepositoryToken = Symbol('IInstitutionsRepository');

export interface IInstitutionsRepository {
  create(data: ICreateInstitutionDTO): Promise<Institution>;

  findById(id: string): Promise<Institution | null>;

  findByTitle(title: string): Promise<Institution | null>;

  findAll(
    findAllInstitutionsDTO: IFindAllInstitutionsDTO
  ): Promise<{ institutions: Institution[]; count: number }>;
}
