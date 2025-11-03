import type { IFindAllInstitutionsDTO } from '../../dtos';
import type { Institution } from '../../entities/Institution.entity';

export const IFindAllInstitutionsServiceToken = Symbol('IFindAllInstitutionsService');

export interface IFindAllInstitutionsService {
  execute(
    findAllInstitutionsDTO: IFindAllInstitutionsDTO
  ): Promise<{ institutions: Institution[]; count: number }>;
}
