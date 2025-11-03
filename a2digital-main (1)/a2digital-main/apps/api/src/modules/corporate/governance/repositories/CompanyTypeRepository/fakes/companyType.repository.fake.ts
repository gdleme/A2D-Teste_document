import { randomInt, randomUUID } from 'crypto';
import type { CompanyType } from 'database';
import type { ICompanyTypeRepository } from '../interfaces/companyType.repository.interface';

export class FakeCompanyTypeRepository implements ICompanyTypeRepository {
  private companyTypes: CompanyType[] = [];

  public async findByOrCreate(title: string): Promise<CompanyType> {
    const companyTypeFound = this.companyTypes.find((companyType) => companyType.title === title);

    if (!companyTypeFound) {
      const CURRENT_DATE = new Date();

      const newCompanyType: CompanyType = {
        id: randomInt(200),
        idNav: randomUUID(),
        title,
        createdAt: CURRENT_DATE,
        updatedAt: CURRENT_DATE
      };

      this.companyTypes.push(newCompanyType);

      return newCompanyType;
    }

    return companyTypeFound;
  }
}
