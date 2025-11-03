import { randomInt, randomUUID } from 'crypto';
import type { CnpjStatus, CnpjStatuses } from 'database';
import type { ICNPJStatusRepository } from '../interfaces/cnpjStatus.repository.interface';

export class FakeCnpjStatusRepository implements ICNPJStatusRepository {
  private cnpjStatuses: CnpjStatus[] = [];

  public async findByOrCreate(code: string): Promise<CnpjStatus> {
    const cnpjStatusFound = this.cnpjStatuses.find((cnpjStatus) => cnpjStatus.title === code);

    if (!cnpjStatusFound) {
      const CURRENT_DATE = new Date();

      const newCnpjStatus: CnpjStatus = {
        id: randomInt(200),
        idNav: randomUUID(),
        title: code as CnpjStatuses,
        createdAt: CURRENT_DATE,
        updatedAt: CURRENT_DATE
      };

      this.cnpjStatuses.push(newCnpjStatus);

      return newCnpjStatus;
    }

    return cnpjStatusFound;
  }
}
