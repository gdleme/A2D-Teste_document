import type { Cnae } from 'database';

export interface ICNAERepository {
  findByOrCreate(data: {
    code: string;
    title: string;
  }): Promise<Cnae>;
}
