import { randomUUID } from 'crypto';
import type {
  ICreateCompanyPriceTableDTO,
  IUpdateCompanyPriceTableDTO
} from 'src/modules/priceTable/dtos';
import type { CompanyPriceTable } from 'src/modules/priceTable/entities/CompanyPriceTable.entity';
import type { ICompanyPriceTableRepository } from '../ICompanyPriceTable.repository';

export class FakeCompanyPriceTableRepository implements ICompanyPriceTableRepository {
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

  public async findByCompanyId(companyId: number): Promise<CompanyPriceTable | null> {
    const currentDate = new Date();

    const companyPriceTable = this.companyPriceTables.find(
      (companyPriceTable) =>
        companyPriceTable.companyId === companyId &&
        companyPriceTable.createdAt < currentDate &&
        companyPriceTable.expiredAt >= currentDate
    );

    if (!companyPriceTable) {
      return null;
    }

    return companyPriceTable;
  }

  public async findByPriceTableId(priceTableId: number): Promise<CompanyPriceTable[]> {
    const companyPriceTable = this.companyPriceTables.filter(
      (companyPriceTable) => companyPriceTable.priceTableId === priceTableId
    );

    return companyPriceTable;
  }

  public async findByIdNav(companyPriceTableId: string): Promise<CompanyPriceTable | null> {
    const companyPriceTable = this.companyPriceTables.find(
      (priceTable) => priceTable.idNav === companyPriceTableId
    );

    if (!companyPriceTable) {
      return null;
    }

    return companyPriceTable;
  }

  public async update(
    companyPriceTableId: string,
    data: IUpdateCompanyPriceTableDTO
  ): Promise<CompanyPriceTable> {
    const findIndex = this.companyPriceTables.findIndex(
      (item) => item.idNav === companyPriceTableId
    );

    if (findIndex < 0) return null;

    this.companyPriceTables[findIndex] = Object.assign(this.companyPriceTables[findIndex], data);

    return this.companyPriceTables[findIndex];
  }

  public async deleteMany(priceTableId: number): Promise<void> {
    this.companyPriceTables = this.companyPriceTables.filter(
      (item) => item.priceTableId !== priceTableId
    );
  }
}
