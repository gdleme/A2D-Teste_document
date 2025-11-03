import type { ICreateInstitutionDTO, IUpdateInstitutionDTO } from '../dtos';
import type { Institution } from '../entities/Institution.entity';

export interface IInstitutionsRepository {
  create(data: ICreateInstitutionDTO): Promise<Institution>;
  findByTitle(title: string): Promise<Institution | null>;
  findOrCreateInstitutionByTitle(title: string): Promise<Institution>;
  findById(id: number): Promise<Institution | null>;
  update(institutionId: string, data: IUpdateInstitutionDTO): Promise<Institution>;
}
