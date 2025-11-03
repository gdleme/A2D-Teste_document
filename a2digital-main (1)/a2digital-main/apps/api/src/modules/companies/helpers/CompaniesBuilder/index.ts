import { randomUUID } from 'crypto';
import type { Company } from '../../entities/Company.entity';

export class CompanyBuilder {
  private companyData: Company;

  constructor(id: number) {
    const now = new Date();
    this.companyData = {
      id: id,
      idNav: randomUUID(),
      name: 'any_name',
      document: randomUUID(),
      externalId: randomUUID(),
      createdAt: now,
      updatedAt: now,
      netofficeIntegration: false
    };
  }

  setName(name: string) {
    this.companyData.name = name;
    return this;
  }

  setDocument(document: string) {
    this.companyData.document = document;
    return this;
  }

  setExternalId(externalId: string) {
    this.companyData.externalId = externalId;
    return this;
  }

  build() {
    return this.companyData;
  }
}
