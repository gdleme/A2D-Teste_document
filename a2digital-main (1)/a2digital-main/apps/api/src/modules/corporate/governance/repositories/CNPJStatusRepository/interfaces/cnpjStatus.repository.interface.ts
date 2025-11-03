import type { CnpjStatus } from 'database';

export interface ICNPJStatusRepository {
  findByOrCreate(code: string): Promise<CnpjStatus>;
}
