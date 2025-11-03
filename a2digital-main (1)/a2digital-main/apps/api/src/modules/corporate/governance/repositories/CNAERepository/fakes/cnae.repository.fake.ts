import { randomInt, randomUUID } from 'crypto';
import type { Cnae } from 'database';
import type { ICNAERepository } from '../interfaces/cnae.repository.interface';

export class FakeCnaeRepository implements ICNAERepository {
  private cnaes: Cnae[] = [];

  public async findByOrCreate({ code, title }: { code: string; title: string }): Promise<Cnae> {
    const cnaeFound = this.cnaes.find((cnae) => cnae.code === code && cnae.title === title);

    if (!cnaeFound) {
      const CURRENT_DATE = new Date();

      const newCnae: Cnae = {
        id: randomInt(200),
        idNav: randomUUID(),
        code,
        title,
        createdAt: CURRENT_DATE,
        updatedAt: CURRENT_DATE
      };

      this.cnaes.push(newCnae);

      return newCnae;
    }

    return cnaeFound;
  }
}
