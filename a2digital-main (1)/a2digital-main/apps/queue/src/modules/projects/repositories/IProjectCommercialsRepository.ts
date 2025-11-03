import type { IProjectCommercialDTO } from '../dtos/IProjectCommercial.dto';

export const IProjectCommercialsRepositoryToken = Symbol('IProjectCommercialsRepository');

export interface IProjectCommercialsRepository {
  create(params: IProjectCommercialDTO): Promise<void>;
}
