import { randomUUID } from 'crypto';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { ICreateCompanyPriceTableDTO } from 'src/modules/priceTable/dtos';
import type { CompanyPriceTable } from 'src/modules/priceTable/entities/CompanyPriceTable';
import type { ICompanyPriceTableRepository } from '../interfaces/ICompanyPriceTable.repository';

export class FakeCompanyPriceTableRepository implements ICompanyPriceTableRepository {
  constructor(private companiesRepository: ICompaniesRepository) {}

  private companyPriceTables: CompanyPriceTable[] = [];

  public async create(data: ICreateCompanyPriceTableDTO): Promise<CompanyPriceTable> {
    const currentDate = new Date();

    const companyPriceTable: CompanyPriceTable = {
      id: this.companyPriceTables.length + 1,
      idNav: randomUUID(),
      companyId: data.companyId,
      priceTableId: data.priceTableId,
      expiredAt: data.expiredAt,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };

    this.companyPriceTables.push(companyPriceTable);

    return companyPriceTable;
  }

  public async findByExpiration(): Promise<CompanyPriceTable[]> {
    const currentDate = new Date();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);

    const companyPriceTables = this.companyPriceTables.filter(
      (priceTable) => priceTable.expiredAt >= currentDate && priceTable.expiredAt <= futureDate
    );

    if (companyPriceTables.length === 0) {
      return companyPriceTables;
    }

    for (let i = 0; i < companyPriceTables.length; i++) {
      const companyPriceTable = companyPriceTables[i];

      const company = await this.companiesRepository.findById(companyPriceTable.companyId);

      companyPriceTables[i] = Object.assign(companyPriceTable, { company });
    }

    return companyPriceTables;
  }
}
