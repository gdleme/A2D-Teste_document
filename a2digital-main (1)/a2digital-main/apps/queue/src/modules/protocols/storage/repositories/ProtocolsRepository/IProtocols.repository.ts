import type { Protocol } from 'database';

export const IProtocolsRepositoryToken = Symbol('IProtocolsRepository');

export interface IProtocolsRepository {
  findByCode(code: string): Promise<Protocol>;
}
