import type { Protocol } from 'database';
import type { IFindAllProtocolsByFiltersDTO } from '../dtos/IFindAllProtocolsByFilters.dto';

export const IProtocolsRepositoryToken = Symbol('IProtocolsRepository');

export interface IProtocolsRepository {
  findAllByFilters(params: IFindAllProtocolsByFiltersDTO): Promise<Protocol[]>;
}
